import { X } from 'lucide-react';

interface WafakItem {
  id: string;
  tajuk: string;
  rujukan: string;
  saiz: number;
  catatan: string;
  sel: string[][];
}

interface WafakModalProps {
  wafak: WafakItem | null;
  onClose: () => void;
}

export function WafakModal({ wafak, onClose }: WafakModalProps) {
  if (!wafak) return null;

  const isArabic = wafak.sel.some((row) =>
    row.some((cell) => /[\u0600-\u06FF]/.test(cell)),
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-navy-950/75 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={wafak.tajuk}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl animate-sheet-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-600">
              Rujukan {wafak.rujukan}
            </p>
            <h3 className="text-base font-bold text-navy-900 mt-0.5">
              {wafak.tajuk}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup paparan wafak"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="my-4 overflow-x-auto">
          <table
            dir={isArabic ? 'rtl' : 'ltr'}
            className="w-full border-collapse table-fixed"
          >
            <tbody>
              {wafak.sel.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`border-2 border-navy-900 text-center align-middle p-2.5 sm:p-3 ${
                        isArabic
                          ? 'font-arabic text-base sm:text-lg text-navy-900'
                          : 'font-bold text-lg text-navy-900 tabular-nums'
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">{wafak.catatan}</p>

        <button
          type="button"
          onClick={onClose}
          className="mt-4 w-full min-h-[44px] rounded-xl bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800"
        >
          Tutup
        </button>
      </div>
    </div>
  );
}
