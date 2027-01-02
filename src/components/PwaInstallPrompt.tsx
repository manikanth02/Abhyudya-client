import { useEffect, useState } from 'react';
import { Download, Share, WifiOff, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

const DISMISS_STORAGE_KEY = 'abhyudaya_pwa_prompt_dismissed_at';
const DISMISS_COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000;

function isRunningStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return (
    window.matchMedia('(display-mode: standalone)').matches || nav.standalone === true
  );
}

function isIosSafari(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent;
  const isIos = /iPad|iPhone|iPod/.test(ua);
  const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
  return isIos && isSafari;
}

function wasRecentlyDismissed(): boolean {
  try {
    const raw = localStorage.getItem(DISMISS_STORAGE_KEY);
    if (!raw) return false;
    return Date.now() - Number(raw) < DISMISS_COOLDOWN_MS;
  } catch {
    return false;
  }
}

export function PwaInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showIosGuide, setShowIosGuide] = useState(false);
  const [dismissed, setDismissed] = useState(() => wasRecentlyDismissed());
  const [isOffline, setIsOffline] = useState(() =>
    typeof navigator === 'undefined' ? false : !navigator.onLine
  );

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    if (!isRunningStandalone()) {
      const handleBeforeInstall = (event: Event) => {
        event.preventDefault();
        setDeferredPrompt(event as BeforeInstallPromptEvent);
      };
      const handleAppInstalled = () => {
        setDeferredPrompt(null);
        setShowIosGuide(false);
        setDismissed(true);
      };

      window.addEventListener('beforeinstallprompt', handleBeforeInstall);
      window.addEventListener('appinstalled', handleAppInstalled);

      if (isIosSafari() && !wasRecentlyDismissed()) {
        setShowIosGuide(true);
      }

      return () => {
        window.removeEventListener('online', handleOnline);
        window.removeEventListener('offline', handleOffline);
        window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
        window.removeEventListener('appinstalled', handleAppInstalled);
      };
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleDismiss = () => {
    setDismissed(true);
    setDeferredPrompt(null);
    setShowIosGuide(false);
    try {
      localStorage.setItem(DISMISS_STORAGE_KEY, String(Date.now()));
    } catch {
      // ignore storage errors
    }
  };

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
      setDismissed(true);
    }
  };

  const showInstallCard = !dismissed && !isRunningStandalone() && (Boolean(deferredPrompt) || showIosGuide);

  return (
    <>
      {isOffline && (
        <div
          role="status"
          className="no-print fixed bottom-20 sm:bottom-4 left-4 z-40 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-navy-900/95 text-amber-200 border border-amber-300/30 shadow-lg text-xs font-bold backdrop-blur-md"
        >
          <WifiOff className="w-3.5 h-3.5 text-saffron-400 shrink-0" />
          <span>Offline mode — cached pages &amp; saved QR pass remain available</span>
        </div>
      )}

      {showInstallCard && (
        <aside
          aria-label="Install Abhyudaya App"
          className="no-print fixed bottom-20 sm:bottom-4 right-4 left-4 sm:left-auto sm:w-[360px] z-40 rounded-3xl bg-white border border-[#14264B]/12 shadow-2xl p-3.5 flex items-center gap-3"
        >
          <div className="w-12 h-12 rounded-2xl overflow-hidden bg-abhyudaya-hero border border-[#14264B]/10 shrink-0 flex items-center justify-center p-0.5">
            <img
              src="/icons/icon-192.png"
              alt="Abhyudaya App Icon"
              width={48}
              height={48}
              className="w-full h-full object-cover rounded-xl"
            />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs font-extrabold text-navy-900 truncate">
              Install Abhyudaya 2027
            </p>
            {deferredPrompt ? (
              <p className="text-[11px] text-[#5F626B] leading-snug">
                Quick access to your QR Entry Pass &amp; Sankalps even on weak venue signal.
              </p>
            ) : (
              <p className="text-[11px] text-[#5F626B] leading-snug inline-flex items-center gap-1 flex-wrap">
                Tap <Share className="w-3 h-3 text-royal-600 inline" /> then{' '}
                <strong className="text-navy-900">Add to Home Screen</strong>.
              </p>
            )}
          </div>

          {deferredPrompt && (
            <button
              type="button"
              onClick={handleInstallClick}
              className="shrink-0 inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-abhyudaya-cta text-white text-xs font-extrabold shadow-sm hover:brightness-105 transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Install</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss install prompt"
            className="shrink-0 w-7 h-7 rounded-full text-slate-400 hover:text-navy-900 hover:bg-slate-100 flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </aside>
      )}
    </>
  );
}
