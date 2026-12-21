import VibeOrbs, { type OrbState } from './VibeOrbs';

const copy: Record<OrbState, { title: string; body: string }> = {
  idle: { title: 'Two strangers, one spark.', body: 'Press Find a vibe and we pair you with one random person. No sign-up, nothing saved.' },
  waiting: { title: 'Circling…', body: "We're looking for someone who's free right now. This is usually quick." },
  connected: { title: "You're vibing.", body: 'Say hi, ask something fun, and keep personal details to yourself.' },
  ended: { title: 'They drifted off.', body: 'It happens. Find a new vibe whenever you are ready.' },
  offline: { title: 'Out of range.', body: "You're offline or the server is away. The app still opens, but matching needs a connection." },
};

export default function Aside({ state }: { state: OrbState }) {
  const c = copy[state];
  return (
    <aside className="panel hidden flex-col justify-between p-7 md:flex">
      <div>
        <VibeOrbs state={state} className="mx-auto h-56 w-56 lg:h-64 lg:w-64" />
        <h2 key={state} className="mt-6 font-display text-3xl font-bold leading-tight tracking-[-0.03em] animate-rise">
          {c.title}
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">{c.body}</p>
      </div>

      <dl className="mt-8 space-y-2.5 border-t border-white/[0.06] pt-5 text-sm text-muted">
        <div className="flex items-center justify-between">
          <dt>Send</dt>
          <dd>
            <kbd className="kbd">Enter</kbd>
          </dd>
        </div>
        <div className="flex items-center justify-between">
          <dt>New line</dt>
          <dd className="flex gap-1">
            <kbd className="kbd">Shift</kbd>
            <kbd className="kbd">Enter</kbd>
          </dd>
        </div>
        <div className="flex items-center justify-between">
          <dt>React with a heart</dt>
          <dd className="text-xs text-cream">double-click a message</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt>Emoji shortcut</dt>
          <dd>
            <kbd className="kbd">:fire:</kbd>
          </dd>
        </div>
        <div className="flex items-center justify-between">
          <dt>Next stranger</dt>
          <dd className="flex gap-1">
            <kbd className="kbd">Esc</kbd>
            <kbd className="kbd">Esc</kbd>
          </dd>
        </div>
      </dl>
    </aside>
  );
}
