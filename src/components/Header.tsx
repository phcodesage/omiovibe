import { Download } from 'lucide-react';
import { OmiMark } from './Omi';
import StatusPill from './StatusPill';
import type { Mood } from './Omi';

interface Props {
  state: Mood;
  canInstall: boolean;
  onInstall: () => void;
}

export default function Header({ state, canInstall, onInstall }: Props) {
  return (
    <header className="safe-top">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-8 md:py-5">
        <a href="/" className="flex items-center gap-2" aria-label="omiovibe home">
          <OmiMark className="h-8 w-8 md:h-10 md:w-10" />
          <span className="font-display text-[23px] font-semibold tracking-tight text-grape md:text-[28px]">omiovibe</span>
        </a>
        <div className="flex items-center gap-2">
          <StatusPill state={state} />
          {canInstall && (
            <button onClick={onInstall} className="btn-white px-3 py-1.5 text-xs" aria-label="Install omiovibe">
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Install</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
