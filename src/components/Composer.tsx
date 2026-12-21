import { useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { MAX_MESSAGE_LENGTH } from '../lib/config';

interface Props {
  onSend: (text: string) => boolean;
  onTyping: () => void;
}

export default function Composer({ onSend, onTyping }: Props) {
  const [text, setText] = useState('');
  const input = useRef<HTMLTextAreaElement>(null);

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (onSend(text)) {
      setText('');
      input.current?.focus();
    }
  };

  const left = MAX_MESSAGE_LENGTH - text.length;

  return (
    <form onSubmit={submit} className="safe-bottom border-t border-white/[0.06] px-3 pt-3 md:px-6">
      <div className="mx-auto flex max-w-2xl items-end gap-2">
        <label className="sr-only" htmlFor="composer">
          Message
        </label>
        <textarea
          id="composer"
          ref={input}
          rows={1}
          autoFocus
          value={text}
          maxLength={MAX_MESSAGE_LENGTH}
          onChange={(e) => {
            setText(e.target.value);
            onTyping();
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              submit();
            }
          }}
          placeholder="Say something nice…"
          className="max-h-32 min-h-[48px] flex-1 resize-none rounded-[1.5rem] border border-white/10 bg-ink-3/80 px-5 py-3 text-base leading-snug text-cream placeholder:text-muted/70 focus:border-mint/50 focus:outline-none focus:ring-2 focus:ring-mint/20"
          style={{ fieldSizing: 'content' } as React.CSSProperties}
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ember text-ink shadow-[0_8px_24px_-8px_rgba(255,111,78,0.8)] transition active:scale-95 disabled:bg-ink-4 disabled:text-muted disabled:shadow-none"
          aria-label="Send message"
        >
          <ArrowUp className="h-5 w-5" strokeWidth={2.6} />
        </button>
      </div>
      {left < 100 && <p className="mx-auto mt-1 max-w-2xl px-2 text-right text-[11px] text-muted">{left} left</p>}
    </form>
  );
}
