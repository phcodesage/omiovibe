import { useEffect, useState } from 'react';
import VibeOrbs from './VibeOrbs';

const tips = [
  'Tip: open with a question. "Best snack ever?" works better than "hi".',
  "Tip: never share your name, number or socials. That's the whole point.",
  'Tip: not your vibe? Hit Next. No hard feelings.',
  'Tip: on a phone? Install omiovibe and it opens like an app.',
];

export default function Searching({ onCancel }: { onCancel: () => void }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % tips.length), 3800);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex h-full flex-col items-center justify-center px-6 py-10 text-center animate-fade">
      <VibeOrbs state="waiting" className="mb-6 h-44 w-44 md:hidden" />
      <h2 className="font-display text-3xl font-bold tracking-[-0.03em] md:text-4xl">Finding your vibe…</h2>
      <p key={i} className="mt-3 min-h-[3rem] max-w-sm text-[15px] leading-relaxed text-muted animate-rise">
        {tips[i]}
      </p>
      <button onClick={onCancel} className="btn-ghost mt-6">
        Cancel
      </button>
    </div>
  );
}
