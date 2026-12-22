import Omi from './Omi';
import type { Link } from '../hooks/useSocket';

interface Props {
  onStart: () => void;
  link: Link;
  online: boolean;
}

export default function Landing({ onStart, link, online }: Props) {
  const ready = online && link === 'online';
  const hint = !online
    ? "Omi's napping because you're offline. Matching needs the internet."
    : link === 'unreachable'
      ? "Omi can't reach the server right now. We'll keep trying."
      : link === 'connecting'
        ? 'Omi is waking up…'
        : null;

  return (
    <div className="flex h-full flex-col items-center justify-center px-6 py-8 text-center animate-fade">
      <div className="relative">
        <div className="absolute -left-[78px] -top-3 rounded-[1.25rem] rounded-br-md bg-white px-3.5 py-2.5 text-left font-display text-[15px] font-semibold leading-tight shadow-soft md:-left-32 md:text-base">
          {ready ? (
            <>
              psst… wanna
              <br />
              meet someone?
            </>
          ) : (
            <>zzz…</>
          )}
        </div>
        <Omi mood={ready ? 'idle' : 'offline'} className="ml-12 h-40 w-40 md:h-48 md:w-48" />
      </div>

      <h1 className="mt-4 font-display text-[2.4rem] font-bold leading-[1.02] tracking-tight md:text-[3.4rem]">
        Meet someone new,
        <br />
        <span className="text-grape">the cozy way.</span>
      </h1>
      <p className="mt-3 max-w-sm text-[15.5px] leading-relaxed text-soft">
        No names, no profiles, nothing saved. Just you, a stranger and Omi keeping it friendly.
      </p>

      <button onClick={onStart} disabled={!ready} className="btn-primary mt-7 w-full max-w-xs py-4 text-[21px]">
        Find a buddy <span aria-hidden="true">✨</span>
      </button>
      {hint && <p className="mt-3 max-w-xs text-sm text-soft">{hint}</p>}

      <ul className="mt-6 flex flex-wrap justify-center gap-2">
        <li className="chip">💜 be kind</li>
        <li className="chip">🙈 stay anon</li>
        <li className="chip">👋 leave anytime</li>
      </ul>
    </div>
  );
}
