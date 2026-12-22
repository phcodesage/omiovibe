import { useEffect, useState } from 'react';
import Omi from './Omi';

const tips = [
  'Tip: open with a question. "Best snack ever?" beats "hi".',
  "Tip: keep your name, number and socials to yourself. That's the cozy rule.",
  'Tip: not your vibe? Tap Next. No hard feelings.',
  'Tip: double-tap a message to send a ❤️.',
  'Tip: install omiovibe and Omi lives on your home screen.',
];

export default function Searching({ onCancel }: { onCancel: () => void }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % tips.length), 3800);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex h-full flex-col items-center justify-center px-6 py-10 text-center animate-fade">
      <Omi mood="waiting" className="mb-4 h-40 w-40 md:h-48 md:w-48" />
      <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">Omi is finding you a buddy…</h2>
      <p key={i} className="mt-3 min-h-[3rem] max-w-sm text-[15px] leading-relaxed text-soft animate-rise">
        {tips[i]}
      </p>
      <button onClick={onCancel} className="btn-white mt-6">
        Cancel
      </button>
    </div>
  );
}
