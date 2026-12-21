import { Share, PlusSquare, X } from 'lucide-react';
import { LogoMark } from './Logo';

/** iOS Safari has no install prompt, so we show how to add it by hand. */
export default function InstallSheet({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/70 p-3 backdrop-blur-sm animate-fade md:items-center" onClick={onClose}>
      <div
        className="panel safe-bottom w-full max-w-sm p-6 animate-rise"
        role="dialog"
        aria-modal="true"
        aria-labelledby="install-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <LogoMark className="h-12 w-12" />
          <button onClick={onClose} className="rounded-full p-2 text-muted hover:bg-white/5" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>
        <h2 id="install-title" className="mt-4 font-display text-2xl font-bold tracking-tight">
          Put omiovibe on your home screen
        </h2>
        <ol className="mt-4 space-y-3 text-[15px] text-muted">
          <li className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white/[0.06] text-cream">
              <Share className="h-4 w-4" />
            </span>
            Tap Share in Safari's toolbar.
          </li>
          <li className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white/[0.06] text-cream">
              <PlusSquare className="h-4 w-4" />
            </span>
            Choose Add to Home Screen.
          </li>
        </ol>
        <button onClick={onClose} className="btn-primary mt-6 w-full">
          Got it
        </button>
      </div>
    </div>
  );
}
