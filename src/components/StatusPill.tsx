import type { Mood } from './Omi';

const look: Record<Mood, { label: string; dot: string }> = {
  idle: { label: 'ready', dot: 'bg-mint' },
  waiting: { label: 'looking…', dot: 'bg-butter animate-pulse' },
  connected: { label: 'chatting', dot: 'bg-mint' },
  ended: { label: 'chat ended', dot: 'bg-rose' },
  offline: { label: 'offline', dot: 'bg-soft' },
};

export default function StatusPill({ state }: { state: Mood }) {
  const l = look[state];
  return (
    <span className="chip" role="status" aria-live="polite">
      <span className={`h-2 w-2 rounded-full ${l.dot}`} />
      {l.label}
    </span>
  );
}
