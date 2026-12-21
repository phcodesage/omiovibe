import { useId } from 'react';

/** The omiovibe mark: two strangers (ember + mint) whose overlap glows cream. */
export function LogoMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="18" fill="#1A1624" />
      <rect x="0.5" y="0.5" width="63" height="63" rx="17.5" fill="none" stroke="rgba(255,255,255,0.08)" />
      <g style={{ isolation: 'isolate' }}>
        <circle cx="25" cy="32" r="13" fill="#FF6F4E" style={{ mixBlendMode: 'screen' }} />
        <circle cx="39" cy="32" r="13" fill="#6FF0C9" style={{ mixBlendMode: 'screen' }} />
      </g>
    </svg>
  );
}

export function Wordmark({ className = '' }: { className?: string }) {
  const id = useId();
  return (
    <span className={`font-display font-bold tracking-[-0.04em] ${className}`} aria-label="omiovibe">
      <span aria-hidden="true">omio</span>
      <span aria-hidden="true" className="relative">
        vibe
        <svg
          viewBox="0 0 60 8"
          className="absolute -bottom-1.5 left-0 h-2 w-full"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={id} x1="0" x2="1">
              <stop offset="0" stopColor="#FF6F4E" />
              <stop offset="1" stopColor="#6FF0C9" />
            </linearGradient>
          </defs>
          <path d="M1 5 Q 8 1 15 4 T 30 4 T 45 4 T 59 3" fill="none" stroke={`url(#${id})`} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </span>
    </span>
  );
}
