import { useState } from 'react';
import { Download, X } from 'lucide-react';
import { usePWAInstall } from '../utils/pwa';

interface PWAInstallButtonProps {
  variant?: 'compact' | 'drawer';
  onInstalled?: () => void;
}

export function PWAInstallButton({
  variant = 'drawer',
  onInstalled,
}: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  const handleClick = async () => {
    if (isInstallable) {
      const ok = await install();
      if (ok) onInstalled?.();
    } else if (isIOS) {
      setShowIOSGuide(true);
    }
  };

  if (!isInstallable && !isIOS) {
    return null;
  }

  return (
    <>
      {variant === 'compact' ? (
        <button
          type="button"
          onClick={handleClick}
          aria-label="Pasang aplikasi Intipati"
          className="min-h-[36px] px-3 rounded-2xl bg-lavender-600 hover:bg-lavender-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Pasang</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          className="w-full min-h-[44px] px-3.5 rounded-2xl bg-lavender-600 hover:bg-lavender-500 text-white flex items-center justify-center gap-2 text-xs font-semibold shadow-sm transition-colors"
        >
          <Download className="w-4 h-4" />
          <span>{isIOS ? 'Pasang di iPhone / iPad' : 'Pasang Aplikasi (Luar Talian)'}</span>
        </button>
      )}

      {showIOSGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-[2px] p-4 no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Panduan pemasangan iOS"
        >
          <div className="w-full max-w-sm rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-5 shadow-2xl animate-sheet-up">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Pasang di iPhone / iPad
              </h3>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Tutup panduan"
                className="min-h-[32px] min-w-[32px] rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <ol className="mt-3 space-y-2 text-xs text-slate-600 dark:text-slate-300 list-decimal list-inside leading-relaxed">
              <li>
                Tekan butang <strong>Kongsi (Share)</strong> di bar bawah Safari.
              </li>
              <li>
                Tatal ke bawah dan pilih <strong>Tambah ke Skrin Utama (Add to Home Screen)</strong>.
              </li>
              <li>
                Tekan <strong>Tambah</strong>. Selepas data dimuat turun, Intipati boleh dibuka tanpa internet.
              </li>
            </ol>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-4 w-full min-h-[42px] rounded-2xl bg-slate-900 dark:bg-lavender-500 text-white text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              Faham
            </button>
          </div>
        </div>
      )}
    </>
  );
}
