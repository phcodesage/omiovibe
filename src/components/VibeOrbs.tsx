export type OrbState = 'idle' | 'waiting' | 'connected' | 'ended' | 'offline';

/**
 * The omiovibe signature: two orbs that rest apart (idle), circle each other
 * (waiting), meet with a glowing overlap (connected) and drift apart (ended).
 */
export default function VibeOrbs({ state, className = 'h-40 w-40' }: { state: OrbState; className?: string }) {
  return (
    <svg viewBox="0 0 160 160" className={`orbs ${className}`} data-state={state} role="img" aria-label={labels[state]}>
      <circle className="pulse" cx="80" cy="80" r="62" fill="none" stroke="#F4EFE6" strokeOpacity="0.5" strokeWidth="1.5" />
      <circle className="pulse pulse-2" cx="80" cy="80" r="62" fill="none" stroke="#F4EFE6" strokeOpacity="0.5" strokeWidth="1.5" />
      <circle
        className="ring"
        cx="80"
        cy="80"
        r="66"
        fill="none"
        stroke="#FFC857"
        strokeOpacity="0.6"
        strokeWidth="1.5"
        strokeDasharray="2 10"
        strokeLinecap="round"
      />
      <g className="orbit">
        <circle className="orb orb-a" cx="80" cy="80" r="30" fill="#FF6F4E" />
        <circle className="orb orb-b" cx="80" cy="80" r="30" fill="#6FF0C9" />
      </g>
    </svg>
  );
}

const labels: Record<OrbState, string> = {
  idle: 'Two strangers, ready to meet',
  waiting: 'Looking for a stranger',
  connected: 'Connected with a stranger',
  ended: 'The stranger left',
  offline: 'Offline',
};
