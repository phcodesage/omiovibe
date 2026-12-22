import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import Aside from './components/Aside';
import Landing from './components/Landing';
import Searching from './components/Searching';
import ChatBar from './components/ChatBar';
import Thread from './components/Thread';
import Composer from './components/Composer';
import EndedBar from './components/EndedBar';
import InstallSheet from './components/InstallSheet';
import UpdateToast from './components/UpdateToast';
import Omi, { type Mood } from './components/Omi';
import { useSocket } from './hooks/useSocket';
import { useChat } from './hooks/useChat';
import { useOnline } from './hooks/useOnline';
import { useInstallPrompt } from './hooks/useInstallPrompt';
import { getServerUrl } from './lib/config';

export default function App() {
  const serverUrl = useMemo(getServerUrl, []);
  const { socket, link, isConnected } = useSocket(serverUrl);
  const online = useOnline();
  const chat = useChat(socket, isConnected);
  const { canInstall, install } = useInstallPrompt();
  const [showIosSheet, setShowIosSheet] = useState(false);

  // The home-screen shortcut opens /?start=1 to jump straight into a search.
  const [autoStart, setAutoStart] = useState(() => new URLSearchParams(window.location.search).has('start'));
  useEffect(() => {
    if (autoStart && isConnected) {
      chat.start();
      setAutoStart(false);
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, [autoStart, isConnected, chat]);

  const mood: Mood = !online || (link === 'unreachable' && chat.status === 'idle') ? 'offline' : chat.status;

  const onInstall = async () => {
    if ((await install()) === 'ios') setShowIosSheet(true);
  };

  const inChat = chat.status === 'connected' || chat.status === 'ended';

  return (
    <div className="flex h-[100dvh] flex-col">
      <Header state={mood} canInstall={canInstall} onInstall={onInstall} />

      <main className="mx-auto grid min-h-0 w-full max-w-6xl flex-1 gap-7 md:grid-cols-[1fr_300px] md:px-8 md:pb-8 md:pt-10">
        <section className="relative flex min-h-0 flex-col md:card">
          {inChat && (
            <Omi
              mood={chat.status === 'connected' ? 'connected' : 'ended'}
              className="pointer-events-none absolute -top-[52px] right-14 hidden h-[84px] w-[84px] md:block"
            />
          )}
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden md:rounded-[2rem]">
            {chat.status === 'idle' && <Landing onStart={chat.start} link={link} online={online} />}
            {chat.status === 'waiting' && <Searching onCancel={chat.cancel} />}
            {inChat && (
              <>
                <ChatBar
                  status={chat.status}
                  stranger={chat.match.stranger}
                  strangerTyping={chat.strangerTyping}
                  onNext={chat.next}
                  onLeave={chat.leave}
                />
                <Thread
                  match={chat.match}
                  messages={chat.messages}
                  strangerTyping={chat.strangerTyping}
                  canReact={chat.status === 'connected'}
                  onReact={chat.react}
                />
                {chat.status === 'connected' ? (
                  <Composer onSend={chat.send} onTyping={chat.typing} />
                ) : (
                  <EndedBar onNext={chat.start} onHome={chat.leave} canStart={isConnected && online} />
                )}
              </>
            )}
          </div>
        </section>

        <Aside state={mood} />
      </main>

      {showIosSheet && <InstallSheet onClose={() => setShowIosSheet(false)} />}
      <UpdateToast />
    </div>
  );
}
