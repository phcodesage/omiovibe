import { useEffect, useRef, useState } from 'react';
import { SmilePlus } from 'lucide-react';
import type { Message } from '../hooks/useChat';
import { REACTIONS, bigEmojiCount } from '../lib/emoji';

const time = (d: Date) => d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

interface Props {
  messages: Message[];
  strangerTyping: boolean;
  canReact: boolean;
  onReact: (messageId: string, emoji: string) => void;
}

export default function Thread({ messages, strangerTyping, canReact, onReact }: Props) {
  const end = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const lastCount = useRef(0);

  // Follow new messages, but don't jump when only a reaction changed.
  useEffect(() => {
    if (messages.length !== lastCount.current || strangerTyping) {
      end.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
    lastCount.current = messages.length;
  }, [messages, strangerTyping]);

  useEffect(() => {
    if (!canReact) setSelected(null);
  }, [canReact]);

  // Tap outside or press Esc to close the reaction bar.
  useEffect(() => {
    if (!selected) return;
    const onDown = (e: PointerEvent) => {
      if (!(e.target as HTMLElement).closest('[data-react-zone]')) setSelected(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setSelected(null);
      }
    };
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('keydown', onKey, true);
    return () => {
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('keydown', onKey, true);
    };
  }, [selected]);

  const react = (id: string, emoji: string) => {
    onReact(id, emoji);
    setSelected(null);
  };

  return (
    <div className="scroll-thin flex-1 overflow-y-auto px-3 py-4 md:px-6" role="log" aria-live="polite" aria-label="Chat messages">
      <ol className="mx-auto flex max-w-2xl flex-col gap-1.5">
        {messages.map((m, i) => {
          if (m.sender === 'system') {
            return (
              <li key={m.id} className="my-3 flex justify-center animate-rise">
                <span
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs ${
                    m.tone === 'warn' ? 'border-rose/25 bg-rose/10 text-rose' : 'border-white/10 bg-white/[0.04] text-muted'
                  }`}
                >
                  <svg viewBox="0 0 20 10" className="h-2.5 w-5" aria-hidden="true">
                    <circle cx="6" cy="5" r="4" fill="#FF6F4E" style={{ mixBlendMode: 'screen' }} />
                    <circle cx="14" cy="5" r="4" fill={m.tone === 'warn' ? '#4a4360' : '#6FF0C9'} style={{ mixBlendMode: 'screen' }} />
                  </svg>
                  {m.text}
                </span>
              </li>
            );
          }
          const mine = m.sender === 'you';
          const prev = messages[i - 1];
          const nextMsg = messages[i + 1];
          const first = !prev || prev.sender !== m.sender;
          const last = !nextMsg || nextMsg.sender !== m.sender;
          const big = bigEmojiCount(m.text);
          const reactions = Object.entries(m.reactions ?? {}) as [('you' | 'stranger'), string][];
          const hasReactions = reactions.length > 0;
          // Grouped bubbles: the corner on the speaker's side tucks in, like a stack.
          const shape = mine
            ? `rounded-bubble rounded-br-md ${first ? '' : 'rounded-tr-md'}`
            : `rounded-bubble rounded-bl-md ${first ? '' : 'rounded-tl-md'}`;
          const isSel = selected === m.id;

          return (
            <li
              key={m.id}
              className={`group flex flex-col ${mine ? 'items-end' : 'items-start'} ${first ? 'mt-2' : ''} ${hasReactions ? 'mb-3' : ''} ${
                isSel ? 'relative z-20' : ''
              } animate-rise`}
            >
              {first && (
                <span className={`mb-1 px-2 text-[11px] font-semibold uppercase tracking-[0.14em] ${mine ? 'text-ember/80' : 'text-mint/80'}`}>
                  {mine ? 'you' : 'stranger'}
                </span>
              )}
              <div className={`relative flex max-w-[86%] items-center gap-1 md:max-w-[74%] ${mine ? 'flex-row-reverse' : ''}`} data-react-zone>
                {isSel && (
                  <div
                    className={`absolute bottom-full z-30 mb-2 flex items-center gap-0.5 rounded-full border border-white/10 bg-ink-3 p-1 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.9)] animate-rise ${
                      mine ? 'right-0' : 'left-0'
                    }`}
                    role="toolbar"
                    aria-label="React to message"
                  >
                    {REACTIONS.map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => react(m.id, r)}
                        className={`grid h-10 w-10 place-items-center rounded-full text-[22px] leading-none transition hover:scale-125 hover:bg-white/[0.06] active:scale-95 ${
                          m.reactions?.you === r ? 'bg-ember/20 ring-1 ring-ember/60' : ''
                        }`}
                        aria-label={`React ${r}`}
                        aria-pressed={m.reactions?.you === r}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                )}

                <div
                  role={canReact ? 'button' : undefined}
                  tabIndex={canReact ? 0 : undefined}
                  aria-label={canReact ? `${mine ? 'Your' : "Stranger's"} message. Activate to react, double-tap for a heart.` : undefined}
                  onClick={() => canReact && setSelected(isSel ? null : m.id)}
                  onDoubleClick={() => canReact && react(m.id, '❤️')}
                  onKeyDown={(e) => {
                    if (canReact && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      setSelected(isSel ? null : m.id);
                    }
                  }}
                  className={`relative min-w-0 select-text ${canReact ? 'cursor-pointer' : ''} ${
                    big
                      ? `px-1 leading-none ${big === 1 ? 'text-[56px]' : big === 2 ? 'text-[46px]' : 'text-[38px]'} ${isSel ? 'scale-105' : ''} transition`
                      : `whitespace-pre-wrap break-words px-4 py-2.5 text-[15px] leading-snug ${shape} ${
                          mine ? 'bg-ember text-ink' : 'border border-white/[0.06] bg-ink-3 text-cream'
                        } ${isSel ? 'ring-2 ring-sun/70' : ''}`
                  }`}
                >
                  {big ? <span className="inline-block animate-[pop_.45s_cubic-bezier(.2,1.6,.4,1)_both]">{m.text}</span> : m.text}

                  {hasReactions && (
                    <span
                      className={`absolute -bottom-4 flex items-center gap-0.5 rounded-full border border-white/10 bg-ink-4 px-1.5 py-0.5 text-[15px] leading-none shadow-md ${
                        mine ? 'right-2' : 'left-2'
                      }`}
                      aria-label={`Reactions: ${reactions.map(([w, e]) => `${w === 'you' ? 'you' : 'stranger'} ${e}`).join(', ')}`}
                    >
                      {reactions.length === 2 && reactions[0][1] === reactions[1][1] ? (
                        <>
                          <span className="animate-[pop_.35s_ease_both]">{reactions[0][1]}</span>
                          <span className="pl-0.5 text-[11px] font-semibold text-cream">2</span>
                        </>
                      ) : (
                        reactions.map(([w, e]) => (
                          <span key={w} className={`animate-[pop_.35s_ease_both] ${w === 'you' ? 'rounded-full ring-1 ring-ember/50' : ''}`}>
                            {e}
                          </span>
                        ))
                      )}
                    </span>
                  )}
                </div>

                {canReact && !isSel && (
                  <button
                    type="button"
                    onClick={() => setSelected(m.id)}
                    className="hidden h-8 w-8 shrink-0 place-items-center rounded-full text-muted opacity-0 transition hover:bg-white/[0.06] hover:text-sun focus:opacity-100 group-hover:opacity-100 md:grid"
                    aria-label="Add reaction"
                  >
                    <SmilePlus className="h-4 w-4" />
                  </button>
                )}
              </div>
              {last && <span className={`px-2 text-[11px] text-muted/70 ${hasReactions ? 'mt-5' : 'mt-1'}`}>{time(m.timestamp)}</span>}
            </li>
          );
        })}

        {strangerTyping && (
          <li className="mt-2 flex items-start animate-rise" aria-label="Stranger is typing">
            <div className="flex items-center gap-1.5 rounded-bubble rounded-bl-md border border-white/[0.06] bg-ink-3 px-4 py-3.5">
              <span className="typing-dot h-2 w-2 rounded-full bg-mint" />
              <span className="typing-dot h-2 w-2 rounded-full bg-cream" />
              <span className="typing-dot h-2 w-2 rounded-full bg-ember" />
            </div>
          </li>
        )}
      </ol>
      <div ref={end} />
    </div>
  );
}
