export type Mood = 'idle' | 'waiting' | 'connected' | 'ended' | 'offline';

const BODY = 'M60 10c26 0 50 16 52 46 2 30-18 50-52 50S6 86 8 56C10 26 34 10 60 10z';

/**
 * Omi, omiovibe's mascot. Waves when idle, looks around while searching,
 * bounces when matched, droops when the stranger leaves, sleeps offline.
 */
export default function Omi({ mood = 'idle', className = 'h-32 w-32', wave = true }: { mood?: Mood; className?: string; wave?: boolean }) {
  return (
    <svg viewBox="0 0 130 120" className={`omi ${className}`} data-mood={mood} role="img" aria-label={labels[mood]}>
      {mood === 'connected' && (
        <g fill="#FFD166">
          <path className="spark" d="M14 18l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" />
          <path className="spark spark-2" d="M116 8l2.4 5.6 5.6 2.4-5.6 2.4L116 24l-2.4-5.6-5.6-2.4 5.6-2.4z" />
        </g>
      )}
      {mood === 'offline' && (
        <g className="font-display" fill="#8C84A8" fontWeight="700">
          <text className="zz" x="98" y="26" fontSize="16">z</text>
          <text className="zz zz-2" x="108" y="14" fontSize="12">z</text>
        </g>
      )}
      <g className="body">
        <ellipse cx="60" cy="112" rx="34" ry="5" fill="#2A2440" opacity=".08" />
        {mood === 'idle' && wave && (
          <path className="arm" d="M100 60q14-4 17-22" fill="none" stroke="#6C4CF5" strokeWidth="13" strokeLinecap="round" />
        )}
        <path d={BODY} fill={mood === 'offline' ? '#9C8BEF' : '#6C4CF5'} />
        <path d="M30 30c8-9 20-13 30-13" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="6" strokeLinecap="round" />
        <Face mood={mood} />
      </g>
    </svg>
  );
}

function Face({ mood }: { mood: Mood }) {
  const cheeks = (
    <>
      <ellipse cx="32" cy="74" rx="8" ry="5" fill="#FF9E7A" opacity=".85" />
      <ellipse cx="88" cy="74" rx="8" ry="5" fill="#FF9E7A" opacity=".85" />
    </>
  );
  if (mood === 'connected') {
    return (
      <>
        <path d="M36 58q8-9 16 0M68 58q8-9 16 0" fill="none" stroke="#2A2440" strokeWidth="5" strokeLinecap="round" />
        {cheeks}
        <path d="M48 72q12 14 24 0z" fill="#2A2440" />
      </>
    );
  }
  if (mood === 'offline') {
    return (
      <>
        <path d="M37 60q7 5 14 0M69 60q7 5 14 0" fill="none" stroke="#2A2440" strokeWidth="4.5" strokeLinecap="round" />
        {cheeks}
        <ellipse cx="60" cy="78" rx="5" ry="4" fill="#2A2440" />
      </>
    );
  }
  if (mood === 'ended') {
    return (
      <>
        <g className="eyes">
          <ellipse cx="44" cy="60" rx="6.5" ry="8" fill="#2A2440" />
          <ellipse cx="76" cy="60" rx="6.5" ry="8" fill="#2A2440" />
          <circle cx="46" cy="57" r="2.4" fill="#fff" />
          <circle cx="78" cy="57" r="2.4" fill="#fff" />
        </g>
        <path d="M34 48l14 4M86 48l-14 4" stroke="#2A2440" strokeWidth="3.5" strokeLinecap="round" />
        {cheeks}
        <path d="M52 80q8-6 16 0" fill="none" stroke="#2A2440" strokeWidth="4" strokeLinecap="round" />
      </>
    );
  }
  return (
    <>
      <g className="eyes">
        <ellipse cx="44" cy="58" rx="7" ry="10" fill="#2A2440" />
        <ellipse cx="76" cy="58" rx="7" ry="10" fill="#2A2440" />
        <g className="pupils">
          <circle cx="46" cy="54" r="2.8" fill="#fff" />
          <circle cx="78" cy="54" r="2.8" fill="#fff" />
        </g>
      </g>
      {cheeks}
      {mood === 'waiting' ? (
        <ellipse cx="60" cy="78" rx="4.5" ry="5" fill="#2A2440" />
      ) : (
        <path d="M52 76q8 8 16 0" fill="none" stroke="#2A2440" strokeWidth="4" strokeLinecap="round" />
      )}
    </>
  );
}

/** The stranger: a blob in their own colour, always smiling. */
export function StrangerBlob({ color = '#FF9E7A', className = 'h-10 w-10', away = false }: { color?: string; className?: string; away?: boolean }) {
  return (
    <svg viewBox="0 0 120 112" className={className} aria-hidden="true">
      <path d="M60 8c28 0 48 18 50 44 2 32-20 52-50 52S8 84 10 52C12 24 32 8 60 8z" fill={away ? '#D8D2EA' : color} />
      {away ? (
        <path d="M38 56h14M68 56h14" stroke="#2A2440" strokeWidth="4.5" strokeLinecap="round" opacity=".6" />
      ) : (
        <path d="M36 56q8-8 16 0M68 56q8-8 16 0" fill="none" stroke="#2A2440" strokeWidth="4.5" strokeLinecap="round" />
      )}
      <ellipse cx="32" cy="70" rx="8" ry="5" fill="#fff" opacity=".45" />
      <ellipse cx="88" cy="70" rx="8" ry="5" fill="#fff" opacity=".45" />
      <path d={away ? 'M54 74h12' : 'M52 70q8 7 16 0'} fill="none" stroke="#2A2440" strokeWidth="4" strokeLinecap="round" opacity={away ? 0.6 : 1} />
    </svg>
  );
}

/** Small Omi face for the logo. */
export function OmiMark({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="8 8 108 100" className={className} aria-hidden="true">
      <path d={BODY} fill="#6C4CF5" />
      <ellipse cx="44" cy="58" rx="7.5" ry="10.5" fill="#2A2440" />
      <ellipse cx="76" cy="58" rx="7.5" ry="10.5" fill="#2A2440" />
      <circle cx="46" cy="54" r="3" fill="#fff" />
      <circle cx="78" cy="54" r="3" fill="#fff" />
      <ellipse cx="31" cy="74" rx="8" ry="5" fill="#FF9E7A" />
      <ellipse cx="89" cy="74" rx="8" ry="5" fill="#FF9E7A" />
      <path d="M52 76q8 8 16 0" fill="none" stroke="#2A2440" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
}

const labels: Record<Mood, string> = {
  idle: 'Omi waving hello',
  waiting: 'Omi looking for a buddy',
  connected: 'Omi cheering, you are matched',
  ended: 'Omi looking a little sad, the chat ended',
  offline: 'Omi asleep, you are offline',
};
