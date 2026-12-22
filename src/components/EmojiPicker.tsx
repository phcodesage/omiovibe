import { useEffect, useMemo, useRef, useState } from 'react';
import { Clock, Search } from 'lucide-react';
import { EMOJI_GROUPS, getRecent, pushRecent, searchEmoji } from '../lib/emoji';

interface Props {
  onPick: (emoji: string) => void;
  onClose: () => void;
}

/** omiovibe's emoji drawer: recent, seven groups, and search. Fully offline. */
export default function EmojiPicker({ onPick, onClose }: Props) {
  const [recent, setRecent] = useState<string[]>(getRecent);
  const [tab, setTab] = useState<string>(recent.length ? 'recent' : EMOJI_GROUPS[0].id);
  const [query, setQuery] = useState('');
  const box = useRef<HTMLDivElement>(null);

  // Esc closes the drawer (and is kept away from the "Esc twice = Next" shortcut).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      if (box.current && !box.current.contains(t) && !t.closest('[data-emoji-toggle]')) onClose();
    };
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [onClose]);

  const items = useMemo(() => {
    if (query.trim()) return searchEmoji(query).map((i) => i.e);
    if (tab === 'recent') return recent;
    return EMOJI_GROUPS.find((g) => g.id === tab)?.items.map((i) => i.e) ?? [];
  }, [query, tab, recent]);

  const title = query.trim()
    ? `Results for "${query.trim()}"`
    : tab === 'recent'
      ? 'Recently used'
      : EMOJI_GROUPS.find((g) => g.id === tab)?.label;

  const pick = (e: string) => {
    pushRecent(e);
    setRecent(getRecent());
    onPick(e);
  };

  return (
    <div
      ref={box}
      className="absolute bottom-full left-0 right-0 z-30 mb-3 flex h-[min(350px,50dvh)] flex-col overflow-hidden rounded-[1.9rem] bg-white shadow-float animate-rise md:right-auto md:w-[380px]"
      role="dialog"
      aria-label="Emoji"
    >
      <div className="m-3 mb-2 flex items-center gap-2 rounded-full bg-lilac px-3.5 py-2.5">
        <Search className="h-4 w-4 shrink-0 text-soft" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search emoji"
          aria-label="Search emoji"
          className="min-w-0 flex-1 bg-transparent text-base font-bold text-ink placeholder:text-soft focus:outline-none md:text-sm"
        />
      </div>

      <div className="scroll-thin flex-1 overflow-y-auto px-2 pb-2">
        <p className="sticky top-0 z-10 bg-white/95 px-1.5 pb-1 pt-1.5 text-xs font-extrabold text-soft backdrop-blur">
          {title}
        </p>
        {items.length === 0 ? (
          <p className="px-2 py-6 text-center text-sm font-bold text-soft">
            {tab === 'recent' && !query ? 'Emoji you use show up here.' : 'No emoji match that. Try another word.'}
          </p>
        ) : (
          <div className="grid grid-cols-8 gap-0.5 md:grid-cols-9">
            {items.map((e) => (
              <button
                key={e}
                type="button"
                onClick={() => pick(e)}
                className="grid aspect-square place-items-center rounded-2xl text-[26px] leading-none transition hover:bg-lilac active:scale-90 md:text-2xl"
                aria-label={e}
              >
                {e}
              </button>
            ))}
          </div>
        )}
      </div>

      <nav className="flex items-center justify-between gap-0.5 border-t border-lilac px-2 py-2" aria-label="Emoji groups">
        <Tab active={!query && tab === 'recent'} label="Recent" onClick={() => { setQuery(''); setTab('recent'); }}>
          <Clock className="h-[18px] w-[18px]" />
        </Tab>
        {EMOJI_GROUPS.map((g) => (
          <Tab key={g.id} active={!query && tab === g.id} label={g.label} onClick={() => { setQuery(''); setTab(g.id); }}>
            <span className="text-lg leading-none">{g.icon}</span>
          </Tab>
        ))}
      </nav>
    </div>
  );
}

function Tab({ active, label, onClick, children }: { active: boolean; label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      className={`relative grid h-9 flex-1 place-items-center rounded-full transition ${active ? 'bg-grape text-white' : 'text-soft hover:bg-lilac grayscale-[50%] hover:grayscale-0'}`}
    >
      {children}
    </button>
  );
}
