/**
 * Where the chat server lives.
 * 1. VITE_SERVER_URL if it is set at build time.
 * 2. In dev, the same host the page was opened from, on port 3001, so a phone
 *    on the same Wi-Fi can open http://<your-laptop-ip>:5173 and still connect.
 * 3. In a production build, the page's own origin (server and app on one host).
 */
export function getServerUrl(): string {
  const fromEnv = import.meta.env.VITE_SERVER_URL as string | undefined;
  if (fromEnv && fromEnv.trim()) return fromEnv.trim();
  if (import.meta.env.DEV) {
    return `${window.location.protocol}//${window.location.hostname}:3001`;
  }
  return window.location.origin;
}

export const MAX_MESSAGE_LENGTH = 1000;
