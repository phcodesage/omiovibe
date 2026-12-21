import { Download } from 'lucide-react';
import { LogoMark, Wordmark } from './Logo';
import StatusPill from './StatusPill';
import type { OrbState } from './VibeOrbs';

interface Props {
  state: OrbState;
  canInstall: boolean;
  onInstall: () => void;
}

export default function Header({ state, canInstall, onInstall }: Props) {
  return (
    <header className="safe-top">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-6 md:py-5">
        <a href="/" className="flex items-center gap-2.5" aria-label="omiovibe home">
          <LogoMark className="h-9 w-9 md:h-10 md:w-10" />
          <Wordmark className="text-[22px] md:text-2xl" />
        </a>
        <div className="flex items-center gap-2">
          <StatusPill state={state} />
          {canInstall && (
            <button onClick={onInstall} className="btn-ghost px-3 py-1.5 text-xs" aria-label="Install omiovibe">
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Install</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
