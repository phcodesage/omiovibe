import { useCallback, useRef, useState } from 'react';
import { ArrowUp, Smile } from 'lucide-react';
import { MAX_MESSAGE_LENGTH } from '../lib/config';
import EmojiPicker from './EmojiPicker';

interface Props {
  onSend: (text: string) => boolean;
  onTyping: () => void;
}

const coarse = () => window.matchMedia('(pointer: coarse)').matches;

export default function Composer({ onSend, onTyping }: Props) {
  const [text, setText] = useState('');
  const [picker, setPicker] = useState(false);
  const input = useRef<HTMLTextAreaElement>(null);
  const caret = useRef<number | null>(null);

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (onSend(text)) {
      setText('');
      caret.current = null;
      if (!picker || !coarse()) input.current?.focus();
    }
  };

  // Put the emoji where the cursor was. On phones keep the keyboard closed so the drawer stays in view.
  const insert = (emoji: string) => {
    const el = input.current;
    const at = caret.current ?? el?.selectionStart ?? text.length;
    const end = el && caret.current === null ? el.selectionEnd ?? at : at;
    const next = (text.slice(0, at) + emoji + text.slice(end)).slice(0, MAX_MESSAGE_LENGTH);
    const pos = Math.min(at + emoji.length, next.length);
    setText(next);
    caret.current = pos;
    onTyping();
    if (!coarse() && el) {
      requestAnimationFrame(() => {
        el.focus(); // onFocus clears caret.current, so use the saved position
        el.setSelectionRange(pos, pos);
        caret.current = pos;
      });
    }
  };

  const closePicker = useCallback(() => setPicker(false), []);

  const left = MAX_MESSAGE_LENGTH - text.length;

  return (
    <form onSubmit={submit} className="safe-bottom border-t border-white/[0.06] px-3 pt-3 md:px-6">
      <div className="relative mx-auto flex max-w-2xl items-end gap-2">
        {picker && <EmojiPicker onPick={insert} onClose={closePicker} />}
        <div className="relative flex min-w-0 flex-1 items-end">
          <button
            type="button"
            data-emoji-toggle
            onClick={() => {
              if (!picker && input.current) {
                caret.current = input.current.selectionStart;
                if (coarse()) input.current.blur();
              }
              setPicker((v) => !v);
            }}
            aria-label={picker ? 'Close emoji' : 'Add emoji'}
            aria-expanded={picker}
            className={`absolute bottom-1 left-1 z-10 grid h-10 w-10 place-items-center rounded-full transition ${
              picker ? 'bg-sun text-ink' : 'text-muted hover:bg-white/[0.06] hover:text-sun'
            }`}
          >
            <Smile className="h-[22px] w-[22px]" />
          </button>
          <label className="sr-only" htmlFor="composer">
            Message
          </label>
          <textarea
            id="composer"
            ref={input}
            rows={1}
            autoFocus={!coarse()}
            value={text}
            maxLength={MAX_MESSAGE_LENGTH}
            onFocus={() => {
              caret.current = null;
              if (coarse()) setPicker(false);
            }}
            onChange={(e) => {
              setText(e.target.value);
              caret.current = null;
              onTyping();
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                submit();
              }
            }}
            placeholder="Say something nice…"
            className="max-h-32 min-h-[48px] w-full flex-1 resize-none rounded-[1.5rem] border border-white/10 bg-ink-3/80 py-3 pl-12 pr-5 text-base leading-snug text-cream placeholder:text-muted/70 focus:border-mint/50 focus:outline-none focus:ring-2 focus:ring-mint/20"
            style={{ fieldSizing: 'content' } as React.CSSProperties}
          />
        </div>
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
