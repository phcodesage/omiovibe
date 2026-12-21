import { useEffect, useRef, useState } from 'react';
import { SkipForward, X } from 'lucide-react';
import VibeOrbs from './VibeOrbs';
import type { ChatStatus } from '../hooks/useChat';

interface Props {
  status: ChatStatus;
  strangerTyping: boolean;
  onNext: () => void;
  onLeave: () => void;
}

/** Top strip of a chat: who you're with, plus Next (tap twice) and Leave. */
export default function ChatBar({ status, strangerTyping, onNext, onLeave }: Props) {
  const [armed, setArmed] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const live = status === 'connected';

  const pressNext = () => {
    if (!live || armed) {
      setArmed(false);
      onNext();
      return;
    }
    setArmed(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setArmed(false), 2200);
  };

  // Esc twice skips to the next stranger.
  const pressRef = useRef(pressNext);
  pressRef.current = pressNext;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') pressRef.current();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  useEffect(() => () => timer.current && clearTimeout(timer.current), []);

  return (
    <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] px-3 py-2.5 md:px-6">
      <div className="flex min-w-0 items-center gap-2.5">
        <VibeOrbs state={live ? 'connected' : 'ended'} className="h-10 w-10 shrink-0" />
        <div className="min-w-0 leading-tight">
          <p className="font-display text-[15px] font-semibold tracking-tight">Stranger</p>
          <p className={`truncate text-xs ${live ? 'text-mint' : 'text-rose'}`}>
            {live ? (strangerTyping ? 'typing…' : 'here with you') : 'left the chat'}
          </p>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <button
          onClick={pressNext}
          className={`btn px-4 py-2 text-sm ${armed ? 'bg-sun text-ink' : 'border border-white/10 bg-white/[0.04] text-cream hover:bg-white/[0.08]'}`}
          aria-label={armed ? 'Tap again to skip to the next stranger' : 'Next stranger'}
        >
          <SkipForward className="h-4 w-4" />
          {armed ? 'Sure?' : 'Next'}
        </button>
        {live && (
          <button onClick={onLeave} className="btn-danger h-9 w-9 p-0" aria-label="Leave chat">
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
