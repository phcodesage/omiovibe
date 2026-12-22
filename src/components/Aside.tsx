import type { Mood } from './Omi';

const tip: Record<Mood, string> = {
  idle: 'Tap Find a buddy and I\u2019ll pair you with one random person. Nothing gets saved.',
  waiting: 'Looking for someone who\u2019s free right now. This is usually quick.',
  connected: 'Double-tap a message to send a \u2764\ufe0f. Tap it once for more reactions.',
  ended: 'That one drifted off. Find a new buddy whenever you\u2019re ready.',
  offline: 'I\u2019m napping until you\u2019re back online. The app still opens, but matching needs internet.',
};

export default function Aside({ state }: { state: Mood }) {
  return (
    <aside className="hidden flex-col gap-4 md:flex">
      <div className="rounded-[1.75rem] bg-white p-6 shadow-soft">
        <h2 className="mb-3 font-display text-[22px] font-semibold">Omi&apos;s house rules</h2>
        <ul className="space-y-2.5 text-[14.5px] font-bold text-soft">
          <li>💜 Be kind, there&apos;s a real person there</li>
          <li>🙈 No names, numbers or socials</li>
          <li>👋 Not your vibe? Tap Next, no hard feelings</li>
        </ul>
      </div>

      <div key={state} className="rounded-[1.75rem] bg-butter p-6 animate-rise">
        <h2 className="font-display text-xl font-semibold">Tip from Omi</h2>
        <p className="mt-1.5 text-[14.5px] font-bold text-[#6b5a14]">{tip[state]}</p>
      </div>

      <dl className="space-y-2 rounded-[1.75rem] bg-white/60 p-6 text-sm font-bold text-soft">
        <div className="flex items-center justify-between">
          <dt>Send</dt>
          <dd><kbd className="kbd">Enter</kbd></dd>
        </div>
        <div className="flex items-center justify-between">
          <dt>New line</dt>
          <dd className="flex gap-1"><kbd className="kbd">Shift</kbd><kbd className="kbd">Enter</kbd></dd>
        </div>
        <div className="flex items-center justify-between">
          <dt>Emoji shortcut</dt>
          <dd><kbd className="kbd">:fire:</kbd></dd>
        </div>
        <div className="flex items-center justify-between">
          <dt>Next buddy</dt>
          <dd className="flex gap-1"><kbd className="kbd">Esc</kbd><kbd className="kbd">Esc</kbd></dd>
        </div>
      </dl>
    </aside>
  );
}
