import { useCallback, useEffect, useRef, useState } from 'react';
import type { Socket } from 'socket.io-client';
import { MAX_MESSAGE_LENGTH } from '../lib/config';
import { replaceShortcodes } from '../lib/emoji';

export type ChatStatus = 'idle' | 'waiting' | 'connected' | 'ended';
export type Sender = 'you' | 'stranger' | 'system';

export interface Message {
  id: string;
  text: string;
  sender: Sender;
  timestamp: Date;
  tone?: 'info' | 'warn';
  /** Emoji reactions, one each at most. */
  reactions?: { you?: string; stranger?: string };
}

export interface Nick {
  name: string;
  color: string;
}
export interface Match {
  you: Nick;
  stranger: Nick;
}
const FALLBACK: Match = { you: { name: 'You', color: '#6C4CF5' }, stranger: { name: 'Stranger', color: '#FF9E7A' } };

let localId = 0;
const nextLocalId = () => `local-${Date.now()}-${++localId}`;

export function useChat(socket: Socket | null, isConnected: boolean) {
  const [status, setStatus] = useState<ChatStatus>('idle');
  const [messages, setMessages] = useState<Message[]>([]);
  const [strangerTyping, setStrangerTyping] = useState(false);
  const [match, setMatch] = useState<Match>(FALLBACK);
  const typingTimer = useRef<ReturnType<typeof setTimeout>>();
  const amTyping = useRef(false);
  const statusRef = useRef(status);
  statusRef.current = status;

  const note = useCallback((text: string, tone: Message['tone'] = 'info') => {
    setMessages((prev) => [...prev, { id: nextLocalId(), text, sender: 'system', timestamp: new Date(), tone }]);
  }, []);

  useEffect(() => {
    if (!socket) return;

    const onWaiting = () => {
      setStatus('waiting');
      setMessages([]);
    };
    const onFound = (data: { you?: Nick; stranger?: Nick }) => {
      const m: Match = { you: data?.you ?? FALLBACK.you, stranger: data?.stranger ?? FALLBACK.stranger };
      setMatch(m);
      setStatus('connected');
      setStrangerTyping(false);
      setMessages([
        { id: nextLocalId(), text: `You matched with ${m.stranger.name}. Say hi!`, sender: 'system', timestamp: new Date() },
      ]);
    };
    const onMessage = (data: { id: string; message: string; senderId: string; timestamp: string | Date }) => {
      if (data.senderId !== socket.id) setStrangerTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: data.id,
          text: data.message,
          sender: data.senderId === socket.id ? 'you' : 'stranger',
          timestamp: new Date(data.timestamp),
        },
      ]);
    };
    const onTyping = (isTyping: boolean) => setStrangerTyping(Boolean(isTyping));
    const onReaction = (data: { messageId: string; userId: string; emoji: string | null }) => {
      const who = data.userId === socket.id ? 'you' : 'stranger';
      setMessages((prev) =>
        prev.map((m) => {
          if (m.id !== data.messageId) return m;
          const reactions = { ...m.reactions };
          if (data.emoji) reactions[who] = data.emoji;
          else delete reactions[who];
          return { ...m, reactions };
        }),
      );
    };
    const onLeft = () => {
      setStatus('ended');
      setStrangerTyping(false);
      note('They left the chat. No worries, there are more buddies out there.', 'warn');
    };
    const onError = (err: { message: string }) => note(err?.message || 'Something went wrong.', 'warn');
    const onDrop = () => {
      // Our own link to the server dropped mid-chat or mid-search.
      if (statusRef.current === 'connected') {
        setStatus('ended');
        setStrangerTyping(false);
        note('Connection lost. The chat has ended.', 'warn');
      } else if (statusRef.current === 'waiting') {
        setStatus('idle');
      }
    };

    socket.on('waiting', onWaiting);
    socket.on('chat-found', onFound);
    socket.on('new-message', onMessage);
    socket.on('stranger-typing', onTyping);
    socket.on('reaction', onReaction);
    socket.on('stranger-disconnected', onLeft);
    socket.on('error', onError);
    socket.on('disconnect', onDrop);

    return () => {
      socket.off('waiting', onWaiting);
      socket.off('chat-found', onFound);
      socket.off('new-message', onMessage);
      socket.off('stranger-typing', onTyping);
      socket.off('reaction', onReaction);
      socket.off('stranger-disconnected', onLeft);
      socket.off('error', onError);
      socket.off('disconnect', onDrop);
    };
  }, [socket, note]);

  const stopTyping = useCallback(() => {
    if (typingTimer.current) clearTimeout(typingTimer.current);
    if (amTyping.current && socket) socket.emit('typing', false);
    amTyping.current = false;
  }, [socket]);

  const start = useCallback(() => {
    if (!socket || !isConnected) return;
    setStatus('waiting');
    setMessages([]);
    socket.emit('find-chat');
  }, [socket, isConnected]);

  const cancel = useCallback(() => {
    socket?.emit('cancel-search');
    setStatus('idle');
  }, [socket]);

  const leave = useCallback(() => {
    stopTyping();
    socket?.emit('disconnect-chat');
    setStatus('idle');
    setStrangerTyping(false);
    setMessages([]);
  }, [socket, stopTyping]);

  /** Leave this stranger and look for the next one straight away. */
  const next = useCallback(() => {
    if (!socket || !isConnected) return;
    stopTyping();
    socket.emit('disconnect-chat');
    setStrangerTyping(false);
    setStatus('waiting');
    setMessages([]);
    socket.emit('find-chat');
  }, [socket, isConnected, stopTyping]);

  const send = useCallback(
    (text: string) => {
      const clean = replaceShortcodes(text.trim()).slice(0, MAX_MESSAGE_LENGTH);
      if (!clean || !socket || status !== 'connected') return false;
      socket.emit('send-message', { message: clean });
      stopTyping();
      return true;
    },
    [socket, status, stopTyping],
  );

  const typing = useCallback(() => {
    if (!socket || status !== 'connected') return;
    if (!amTyping.current) {
      socket.emit('typing', true);
      amTyping.current = true;
    }
    if (typingTimer.current) clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(stopTyping, 1200);
  }, [socket, status, stopTyping]);

  /** Tap the same emoji again to take your reaction back. */
  const react = useCallback(
    (messageId: string, emoji: string) => {
      if (!socket || status !== 'connected') return;
      const current = messages.find((m) => m.id === messageId)?.reactions?.you;
      socket.emit('react', { messageId, emoji: current === emoji ? null : emoji });
    },
    [socket, status, messages],
  );

  return { status, messages, strangerTyping, match, start, cancel, leave, next, send, typing, react };
}
