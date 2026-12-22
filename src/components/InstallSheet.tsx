import { PlusSquare, Share, X } from 'lucide-react';
import Omi from './Omi';

/** iOS Safari has no install prompt, so Omi shows how to add it by hand. */
export default function InstallSheet({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/30 p-3 backdrop-blur-sm animate-fade md:items-center" onClick={onClose}>
      <div
        className="safe-bottom w-full max-w-sm rounded-[2rem] bg-white p-6 shadow-float animate-rise"
        role="dialog"
        aria-modal="true"
        aria-labelledby="install-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <Omi mood="idle" className="h-16 w-16" />
          <button onClick={onClose} className="rounded-full p-2 text-soft hover:bg-lilac" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>
        <h2 id="install-title" className="mt-3 font-display text-2xl font-semibold">
          Keep Omi on your home screen
        </h2>
        <ol className="mt-4 space-y-3 text-[15px] font-bold text-soft">
          <li className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-lilac text-grape">
              <Share className="h-4 w-4" />
            </span>
            Tap Share in Safari&apos;s toolbar.
          </li>
          <li className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-lilac text-grape">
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
