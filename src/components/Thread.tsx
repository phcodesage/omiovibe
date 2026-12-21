import { useEffect, useRef } from 'react';
import type { Message } from '../hooks/useChat';

const time = (d: Date) => d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

export default function Thread({ messages, strangerTyping }: { messages: Message[]; strangerTyping: boolean }) {
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    end.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, strangerTyping]);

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
          // Grouped bubbles: the corner on the speaker's side tucks in, like a stack.
          const shape = mine
            ? `rounded-bubble rounded-br-md ${first ? '' : 'rounded-tr-md'}`
            : `rounded-bubble rounded-bl-md ${first ? '' : 'rounded-tl-md'}`;
          return (
            <li key={m.id} className={`flex flex-col ${mine ? 'items-end' : 'items-start'} ${first ? 'mt-2' : ''} animate-rise`}>
              {first && (
                <span className={`mb-1 px-2 text-[11px] font-semibold uppercase tracking-[0.14em] ${mine ? 'text-ember/80' : 'text-mint/80'}`}>
                  {mine ? 'you' : 'stranger'}
                </span>
              )}
              <div
                className={`max-w-[82%] whitespace-pre-wrap break-words px-4 py-2.5 text-[15px] leading-snug md:max-w-[70%] ${shape} ${
                  mine ? 'bg-ember text-ink' : 'border border-white/[0.06] bg-ink-3 text-cream'
                }`}
              >
                {m.text}
              </div>
              {last && <span className="mt-1 px-2 text-[11px] text-muted/70">{time(m.timestamp)}</span>}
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
