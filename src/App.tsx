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
import type { OrbState } from './components/VibeOrbs';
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

  const orbState: OrbState =
    !online || (link === 'unreachable' && chat.status === 'idle')
      ? 'offline'
      : chat.status;

  const onInstall = async () => {
    if ((await install()) === 'ios') setShowIosSheet(true);
  };

  const inChat = chat.status === 'connected' || chat.status === 'ended';

  return (
    <div className="flex h-[100dvh] flex-col">
      <Header state={orbState} canInstall={canInstall} onInstall={onInstall} />

      <main className="mx-auto grid min-h-0 w-full max-w-6xl flex-1 gap-4 md:grid-cols-[minmax(300px,360px)_1fr] md:px-6 md:pb-6">
        <Aside state={orbState} />

        <section className="flex min-h-0 flex-col overflow-hidden md:panel">
          {chat.status === 'idle' && <Landing onStart={chat.start} link={link} online={online} />}
          {chat.status === 'waiting' && <Searching onCancel={chat.cancel} />}
          {inChat && (
            <>
              <ChatBar status={chat.status} strangerTyping={chat.strangerTyping} onNext={chat.next} onLeave={chat.leave} />
              <Thread messages={chat.messages} strangerTyping={chat.strangerTyping} canReact={chat.status === 'connected'} onReact={chat.react} />
              {chat.status === 'connected' ? (
                <Composer onSend={chat.send} onTyping={chat.typing} />
              ) : (
                <EndedBar onNext={chat.start} onHome={chat.leave} canStart={isConnected && online} />
              )}
            </>
          )}
        </section>
      </main>

      {showIosSheet && <InstallSheet onClose={() => setShowIosSheet(false)} />}
      <UpdateToast />
    </div>
  );
}
