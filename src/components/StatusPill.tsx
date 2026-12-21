import type { OrbState } from './VibeOrbs';

const look: Record<OrbState, { label: string; dot: string; text: string }> = {
  idle: { label: 'Ready', dot: 'bg-cream/70', text: 'text-cream/80' },
  waiting: { label: 'Finding a vibe', dot: 'bg-sun animate-pulse', text: 'text-sun' },
  connected: { label: 'Vibing', dot: 'bg-mint', text: 'text-mint' },
  ended: { label: 'Chat ended', dot: 'bg-rose', text: 'text-rose' },
  offline: { label: 'Offline', dot: 'bg-muted', text: 'text-muted' },
};

export default function StatusPill({ state }: { state: OrbState }) {
  const l = look[state];
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium ${l.text}`}
      role="status"
      aria-live="polite"
    >
      <span className={`h-2 w-2 rounded-full ${l.dot}`} />
      {l.label}
    </span>
  );
}
