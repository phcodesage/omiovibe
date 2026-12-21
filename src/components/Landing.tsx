import { ArrowRight, EyeOff, Heart, LogOut } from 'lucide-react';
import VibeOrbs from './VibeOrbs';
import type { Link } from '../hooks/useSocket';

interface Props {
  onStart: () => void;
  link: Link;
  online: boolean;
}

export default function Landing({ onStart, link, online }: Props) {
  const ready = online && link === 'online';
  const hint = !online
    ? "You're offline. omiovibe needs the internet to match you with someone."
    : link === 'unreachable'
      ? "Can't reach the omiovibe server right now. We'll keep trying."
      : link === 'connecting'
        ? 'Warming up the connection…'
        : null;

  return (
    <div className="flex h-full flex-col items-center justify-center px-6 py-10 text-center animate-fade">
      <VibeOrbs state={ready ? 'idle' : 'offline'} className="mb-6 h-40 w-40 md:hidden" />
      <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.2em] text-mint/90">one stranger · zero names</p>
      <h1 className="max-w-md font-display text-[2.6rem] font-extrabold leading-[0.95] tracking-[-0.045em] md:text-6xl">
        Talk to someone <span className="text-ember">new</span>.
      </h1>
      <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted">
        No profiles, no history, no pressure. Tap in, catch a vibe, and leave whenever you like.
      </p>

      <button onClick={onStart} disabled={!ready} className="btn-primary mt-8 px-7 py-4 text-base">
        Find a vibe
        <ArrowRight className="h-5 w-5" />
      </button>
      {hint && <p className="mt-4 max-w-xs text-sm text-muted">{hint}</p>}

      <ul className="mt-10 flex flex-wrap justify-center gap-2">
        <li className="chip">
          <Heart className="h-3.5 w-3.5 text-ember" /> Be kind
        </li>
        <li className="chip">
          <EyeOff className="h-3.5 w-3.5 text-mint" /> Keep it anonymous
        </li>
        <li className="chip">
          <LogOut className="h-3.5 w-3.5 text-sun" /> Leave anytime
        </li>
      </ul>
    </div>
  );
}
