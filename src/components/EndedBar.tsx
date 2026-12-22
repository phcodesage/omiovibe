export default function EndedBar({ onNext, onHome, canStart }: { onNext: () => void; onHome: () => void; canStart: boolean }) {
  return (
    <div className="safe-bottom px-3 pt-3 md:px-4">
      <div className="mx-auto flex max-w-2xl items-center gap-2">
        <button onClick={onNext} disabled={!canStart} className="btn-primary flex-1 py-3.5">
          Find a new buddy <span aria-hidden="true">✨</span>
        </button>
        <button onClick={onHome} className="btn-white py-3.5">
          Home
        </button>
      </div>
    </div>
  );
}
