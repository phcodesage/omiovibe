import { ArrowRight } from 'lucide-react';

export default function EndedBar({ onNext, onHome, canStart }: { onNext: () => void; onHome: () => void; canStart: boolean }) {
  return (
    <div className="safe-bottom border-t border-white/[0.06] px-3 pt-3 md:px-6">
      <div className="mx-auto flex max-w-2xl items-center gap-2">
        <button onClick={onNext} disabled={!canStart} className="btn-primary flex-1">
          Find a new vibe <ArrowRight className="h-4 w-4" />
        </button>
        <button onClick={onHome} className="btn-ghost">
          Home
        </button>
      </div>
    </div>
  );
}
