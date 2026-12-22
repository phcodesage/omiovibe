import 'dotenv/config';
import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';

const PORT = Number(process.env.PORT) || 3001;
const MAX_MESSAGE_LENGTH = 1000;
// The one-tap reactions the app offers. Anything else is ignored.
const REACTIONS = new Set(['❤️', '😂', '😮', '😢', '🔥', '👍']);

// CLIENT_ORIGIN can be one origin or a comma-separated list (see .env.example).
const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);
const corsOrigin = allowedOrigins.length === 1 ? allowedOrigins[0] : allowedOrigins;

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: corsOrigin,
    methods: ['GET', 'POST']
  }
});

app.use(cors({ origin: corsOrigin }));
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

// Store waiting users and active chats
const waitingUsers = new Set();
const activeChats = new Map();
const userSockets = new Map();

// Every match gets two friendly, random nicknames (like "Sleepy Mango").
const ADJECTIVES = ['Sleepy', 'Bubbly', 'Cozy', 'Sunny', 'Fuzzy', 'Breezy', 'Giggly', 'Mellow', 'Sparkly', 'Snuggly', 'Zippy', 'Dreamy', 'Chill', 'Peppy', 'Comfy', 'Jolly', 'Toasty', 'Wobbly', 'Bouncy', 'Starry'];
const NOUNS = ['Mango', 'Peach', 'Dumpling', 'Mochi', 'Otter', 'Panda', 'Cloud', 'Waffle', 'Kiwi', 'Pebble', 'Muffin', 'Noodle', 'Bean', 'Koala', 'Pudding', 'Taco', 'Penguin', 'Bubble', 'Biscuit', 'Lychee'];
const COLORS = ['#FF9E7A', '#FFD166', '#7BE0B4', '#8FC8FF', '#FFA8D2', '#B8A4FF'];
const pick = (list) => list[Math.floor(Math.random() * list.length)];
function nicknamePair() {
  const a = { name: `${pick(ADJECTIVES)} ${pick(NOUNS)}`, color: pick(COLORS) };
  let b;
  do {
    b = { name: `${pick(ADJECTIVES)} ${pick(NOUNS)}`, color: pick(COLORS) };
  } while (b.name === a.name);
  if (b.color === a.color) b.color = COLORS[(COLORS.indexOf(a.color) + 1) % COLORS.length];
  return [a, b];
}

// Chat room class
class ChatRoom {
  constructor(user1, user2) {
    this.id = uuidv4();
    this.users = [user1, user2];
    // Only message ids are kept (so reactions can be checked), never the text.
    this.messageIds = new Set();
    this.createdAt = new Date();
  }

  // Messages are relayed, never stored.
  addMessage(userId, message) {
    const msg = {
      id: uuidv4(),
      userId,
      message,
      timestamp: new Date()
    };
    this.messageIds.add(msg.id);
    return msg;
  }

  getOtherUser(userId) {
    return this.users.find(user => user !== userId);
  }
}

// Find a match for waiting user
function findMatch(currentUser) {
  for (const waitingUser of waitingUsers) {
    if (waitingUser !== currentUser) {
      waitingUsers.delete(waitingUser);
      waitingUsers.delete(currentUser);
      return waitingUser;
    }
  }
  return null;
}

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  userSockets.set(socket.id, socket);

  // User wants to find a chat
  socket.on('find-chat', () => {
    const userId = socket.id;
    
    // Check if user is already in a chat
    if (activeChats.has(userId)) {
      socket.emit('error', { message: 'Already in an active chat' });
      return;
    }

    // Try to find a match
    const match = findMatch(userId);
    
    if (match) {
      // Create new chat room
      const chatRoom = new ChatRoom(userId, match);
      activeChats.set(userId, chatRoom);
      activeChats.set(match, chatRoom);

      // Get sockets for both users
      const userSocket = userSockets.get(userId);
      const matchSocket = userSockets.get(match);

      if (userSocket && matchSocket) {
        // Join both users to the chat room
        userSocket.join(chatRoom.id);
        matchSocket.join(chatRoom.id);

        // Notify both users, each with their own nickname and the stranger's
        const [userNick, matchNick] = nicknamePair();
        userSocket.emit('chat-found', {
          roomId: chatRoom.id,
          you: userNick,
          stranger: matchNick
        });

        matchSocket.emit('chat-found', {
          roomId: chatRoom.id,
          you: matchNick,
          stranger: userNick
        });

        console.log(`Chat created: ${userId} and ${match} in room ${chatRoom.id}`);
      }
    } else {
      // Add to waiting list
      waitingUsers.add(userId);
      socket.emit('waiting', { message: 'Looking for someone to chat with...' });
      console.log('User waiting:', userId);
    }
  });

  // Handle chat messages
  socket.on('send-message', (data) => {
    const userId = socket.id;
    const chatRoom = activeChats.get(userId);

    if (!chatRoom) {
      socket.emit('error', { message: 'No active chat found' });
      return;
    }

    const text = typeof data?.message === 'string' ? data.message.trim().slice(0, MAX_MESSAGE_LENGTH) : '';
    if (!text) return;

    const message = chatRoom.addMessage(userId, text);
    
    // Send message to both users in the chat
    io.to(chatRoom.id).emit('new-message', {
      id: message.id,
      message: message.message,
      senderId: userId,
      timestamp: message.timestamp
    });
  });

  // Emoji reactions: one per person per message; null removes yours
  socket.on('react', (data) => {
    const chatRoom = activeChats.get(socket.id);
    if (!chatRoom) return;
    const messageId = typeof data?.messageId === 'string' ? data.messageId : '';
    const emoji = data?.emoji === null ? null : typeof data?.emoji === 'string' && REACTIONS.has(data.emoji) ? data.emoji : undefined;
    if (!chatRoom.messageIds.has(messageId) || emoji === undefined) return;

    io.to(chatRoom.id).emit('reaction', { messageId, userId: socket.id, emoji });
  });

  // Handle typing indicators
  socket.on('typing', (isTyping) => {
    const userId = socket.id;
    const chatRoom = activeChats.get(userId);

    if (chatRoom) {
      const otherUser = chatRoom.getOtherUser(userId);
      const otherSocket = userSockets.get(otherUser);
      
      if (otherSocket) {
        otherSocket.emit('stranger-typing', Boolean(isTyping));
      }
    }
  });

  // Stop looking for a match (the user pressed Cancel while waiting)
  socket.on('cancel-search', () => {
    waitingUsers.delete(socket.id);
  });

  // Handle chat disconnect
  socket.on('disconnect-chat', () => {
    const userId = socket.id;
    // Leaving also takes you out of the queue, so you can't be matched after you left.
    waitingUsers.delete(userId);
    const chatRoom = activeChats.get(userId);

    if (chatRoom) {
      const otherUser = chatRoom.getOtherUser(userId);
      const otherSocket = userSockets.get(otherUser);

      // Notify the other user
      if (otherSocket) {
        otherSocket.emit('stranger-disconnected');
        otherSocket.leave(chatRoom.id);
      }

      // Clean up
      activeChats.delete(userId);
      activeChats.delete(otherUser);
      socket.leave(chatRoom.id);

      console.log('Chat disconnected:', chatRoom.id);
    }
  });

  // Handle socket disconnection
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    
    const userId = socket.id;
    
    // Remove from waiting list
    waitingUsers.delete(userId);
    
    // Handle active chat disconnection
    const chatRoom = activeChats.get(userId);
    if (chatRoom) {
      const otherUser = chatRoom.getOtherUser(userId);
      const otherSocket = userSockets.get(otherUser);

      if (otherSocket) {
        otherSocket.emit('stranger-disconnected');
        otherSocket.leave(chatRoom.id);
      }

      activeChats.delete(userId);
      activeChats.delete(otherUser);
    }

    // Clean up user socket reference
    userSockets.delete(userId);
  });
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});