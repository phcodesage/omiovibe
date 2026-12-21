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
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center p-3 md:justify-end md:p-6">
      <div className="panel safe-bottom pointer-events-auto flex items-center gap-3 px-4 py-3 text-sm shadow-2xl animate-rise" role="status">
        <span className="h-2 w-2 rounded-full bg-mint" />
        <span>{needRefresh ? 'A fresh version of omiovibe is ready.' : 'omiovibe is ready to open offline.'}</span>
        {needRefresh ? (
          <button onClick={() => updateServiceWorker(true)} className="btn-primary px-3 py-1.5 text-xs">
            Refresh
          </button>
        ) : (
          <button onClick={close} className="btn-ghost px-3 py-1.5 text-xs">
            OK
          </button>
        )}
      </div>
    </div>
  );
}
