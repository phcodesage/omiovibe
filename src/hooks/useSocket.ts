import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';

export type Link = 'connecting' | 'online' | 'unreachable';

export function useSocket(serverUrl: string) {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [link, setLink] = useState<Link>('connecting');

  useEffect(() => {
    const s = io(serverUrl, {
      transports: ['websocket', 'polling'],
      autoConnect: true,
      reconnectionDelayMax: 8000,
    });

    let failures = 0;
    const onConnect = () => {
      failures = 0;
      setLink('online');
    };
    const onDisconnect = () => setLink('connecting');
    const onError = () => {
      failures += 1;
      // Give the first try or two a moment before calling it unreachable.
      setLink(failures >= 2 ? 'unreachable' : 'connecting');
    };

    s.on('connect', onConnect);
    s.on('disconnect', onDisconnect);
    s.on('connect_error', onError);
    setSocket(s);

    return () => {
      s.off('connect', onConnect);
      s.off('disconnect', onDisconnect);
      s.off('connect_error', onError);
      s.close();
    };
  }, [serverUrl]);

  return { socket, link, isConnected: link === 'online' };
}
