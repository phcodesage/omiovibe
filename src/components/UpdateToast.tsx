import { useRegisterSW } from 'virtual:pwa-register/react';

/** Shows when a new version has been downloaded, and once when the app is ready offline. */
export default function UpdateToast() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    offlineReady: [offlineReady, setOfflineReady],
    updateServiceWorker,
  } = useRegisterSW();

  if (!needRefresh && !offlineReady) return null;

  const close = () => {
    setNeedRefresh(false);
    setOfflineReady(false);
  };

  return (
    <div className="safe-bottom pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center p-3 md:justify-end md:p-6">
      <div className="pointer-events-auto flex items-center gap-3 rounded-full bg-white px-4 py-2.5 text-sm font-bold shadow-float animate-rise" role="status">
        <span className="h-2 w-2 rounded-full bg-mint" />
        <span>{needRefresh ? 'Omi has a fresh update for you.' : 'omiovibe can now open offline.'}</span>
        {needRefresh ? (
          <button onClick={() => updateServiceWorker(true)} className="btn-primary px-3 py-1.5 text-xs">
            Refresh
          </button>
        ) : (
          <button onClick={close} className="btn-soft px-3 py-1.5 text-xs">
            OK
          </button>
        )}
      </div>
    </div>
  );
}
