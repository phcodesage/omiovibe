# omiovibe

Meet someone new, the cozy way. omiovibe pairs you with one random stranger for an anonymous text chat: no sign-up, no profiles, nothing stored.

## The look

omiovibe's look is called **Omi**: soft, cozy and friendly.

- **Omi, the mascot:** a little grape-coloured blob who waves on the home screen, looks around while searching, bounces when you're matched, droops when the chat ends and naps when you're offline. Omi is also the app icon.
- **Nicknames:** every match gets two random, friendly nicknames (like "Sleepy Mango"), each with its own colour blob, so the stranger feels like someone without anyone sharing a name.
- **Palette:** lilac `#F1ECFF`, grape `#6C4CF5`, peach `#FF9E7A`, butter `#FFE27A`, mint `#7BE0B4`, ink `#2A2440`.
- **Type:** Fredoka for headings, Nunito for text, both bundled so they work offline.

## Emoji

- Emoji drawer in the message box: recent, seven groups and search. Uses the device's own emoji, so it works offline.
- Tap a message for six one-tap reactions, double-tap it for a ❤️. Tap the same reaction again to take it back.
- Messages of one to three emoji show big, without a bubble.
- Shortcodes like `:fire:` and `:100:` turn into emoji when you send.

## Install as an app (PWA)

omiovibe is an installable Progressive Web App with an offline app shell.

- **Android / Chrome / Edge:** use the Install button in the header, or the browser menu.
- **iPhone / iPad:** tap Install for a short guide (Share, then Add to Home Screen).
- The home-screen icon has a "Find a buddy" shortcut that jumps straight into a search.

The app opens offline, but matching and chatting need a connection to the server. PWA install and the service worker only work on `https://` or `localhost`.

## Run it locally

```bash
npm install
cp .env.example .env   # optional, the defaults work locally
npm run dev            # server on :3001, app on :5173
```

Open http://localhost:5173 in two browser windows to chat with yourself. To test from a phone on the same Wi-Fi, open `http://<your-computer-ip>:5173`; the app finds the server on the same host at port 3001.

## Build

```bash
npm run build     # app + service worker into dist/
npm run preview   # serve the built app
npm run server    # chat server
```

## Settings

| Variable | Default | What it does |
| --- | --- | --- |
| `PORT` | `3001` | Chat server port |
| `CLIENT_ORIGIN` | `http://localhost:5173` | Allowed app origin(s), comma-separated |
| `VITE_SERVER_URL` | same host, port 3001 in dev; the page's own origin in a build | Where the app finds the chat server |

## Keyboard

- `Enter` send, `Shift+Enter` new line
- `Esc` twice: skip to the next buddy
- Double-click a message: ❤️ reaction
