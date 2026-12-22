import { useEffect, useRef, useState } from 'react';
import { RotateCw, X } from 'lucide-react';
import { StrangerBlob } from './Omi';
import type { ChatStatus, Nick } from '../hooks/useChat';

interface Props {
  status: ChatStatus;
  stranger: Nick;
  strangerTyping: boolean;
  onNext: () => void;
  onLeave: () => void;
}

/** Who you're chatting with, plus Next (tap twice) and Leave. */
export default function ChatBar({ status, stranger, strangerTyping, onNext, onLeave }: Props) {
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

  // Esc twice skips to the next buddy.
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
    <div className="mx-3 mt-1 flex items-center gap-2.5 rounded-[1.5rem] bg-white px-3 py-2.5 shadow-soft md:mx-4 md:mt-4 md:bg-lilac md:shadow-none">
      <StrangerBlob color={stranger.color} away={!live} className="h-11 w-11 shrink-0" />
      <div className="min-w-0 flex-1 leading-tight">
        <p className="truncate font-display text-[17px] font-semibold">{stranger.name}</p>
        <p className={`truncate text-xs font-bold ${live ? 'text-[#3BAA79]' : 'text-rose'}`}>
          {live ? (strangerTyping ? 'typing…' : 'here with you') : 'left the chat'}
        </p>
      </div>
      <button
        onClick={pressNext}
        className={`btn shrink-0 px-3.5 py-2 text-sm ${armed ? 'bg-butter text-ink' : 'bg-grape-soft text-grape hover:bg-lilac-2 md:bg-white'}`}
        aria-label={armed ? 'Tap again to skip to the next buddy' : 'Next buddy'}
      >
        {armed ? 'Sure?' : 'Next'}
        <RotateCw className="h-4 w-4" />
      </button>
      {live && (
        <button onClick={onLeave} className="btn h-9 w-9 shrink-0 bg-[#FFECEF] p-0 text-rose hover:bg-[#FFDDE3]" aria-label="Leave chat">
          <X className="h-4 w-4" strokeWidth={2.6} />
        </button>
      )}
    </div>
  );
}
