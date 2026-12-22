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
    <form onSubmit={submit} className="safe-bottom px-3 pt-2 md:px-4">
      <div className="relative mx-auto flex max-w-3xl items-end gap-1.5 rounded-[1.9rem] bg-white p-1.5 shadow-float md:shadow-[0_0_0_1px_rgba(108,76,245,0.12)]">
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
            className={`absolute bottom-0 left-0 z-10 grid h-[46px] w-[46px] place-items-center rounded-full transition ${
              picker ? 'bg-grape text-white' : 'bg-lilac text-grape hover:bg-lilac-2'
            }`}
          >
            <Smile className="h-[22px] w-[22px]" strokeWidth={2.4} />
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
            placeholder="say something sweet…"
            className="max-h-32 min-h-[46px] w-full flex-1 resize-none bg-transparent py-[11px] pl-[56px] pr-3 text-base font-bold leading-snug text-ink placeholder:text-soft/80 focus:outline-none"
            style={{ fieldSizing: 'content' } as React.CSSProperties}
          />
        </div>
        <button
          type="submit"
          disabled={!text.trim()}
          className="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-full bg-grape text-white shadow-[inset_0_-3px_0_rgba(0,0,0,0.15)] transition hover:bg-grape-2 active:scale-95 disabled:bg-lilac disabled:text-soft disabled:shadow-none"
          aria-label="Send message"
        >
          <ArrowUp className="h-5 w-5" strokeWidth={2.8} />
        </button>
      </div>
      {left < 100 && <p className="mx-auto mt-1 max-w-3xl px-3 text-right text-[11px] font-bold text-soft">{left} left</p>}
    </form>
  );
}
