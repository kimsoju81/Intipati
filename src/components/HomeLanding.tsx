import { useMemo } from 'react';
import {
  ArrowRight,
  CalendarDays,
  Clock,
  Trash2,
  User,
  Users,
} from 'lucide-react';
import {
  EVENT_TYPE_OPTIONS,
  toMalaysiaHijri,
  type EventType,
  type HijriOffset,
} from '../utils/peristiwa';
import { getWeton } from '../utils/primbon';
import { getLocalIsoDate } from '../utils/zodiak';

export type HomeMode = 'seorang' | 'pasangan' | 'peristiwa';

export interface SavedResultRecord {
  id: string;
  mode: HomeMode;
  label: string;
  sublabel: string;
  createdAt: string;
  singleName?: string;
  singleDob?: string;
  maleName?: string;
  maleDob?: string;
  femaleName?: string;
  femaleDob?: string;
  eventDate?: string;
  eventType?: EventType;
  hijriOffset?: HijriOffset;
}

interface HomeLandingProps {
  mode: HomeMode;
  singleName: string;
  singleDob: string;
  maleName: string;
  maleDob: string;
  femaleName: string;
  femaleDob: string;
  eventDate: string;
  eventType: EventType;
  hijriOffset: HijriOffset;
  error: string | null;
  history: SavedResultRecord[];
  onChangeMode: (mode: HomeMode) => void;
  onChangeSingleName: (val: string) => void;
  onChangeSingleDob: (val: string) => void;
  onChangeMaleName: (val: string) => void;
  onChangeMaleDob: (val: string) => void;
  onChangeFemaleName: (val: string) => void;
  onChangeFemaleDob: (val: string) => void;
  onChangeEventDate: (val: string) => void;
  onChangeEventType: (val: EventType) => void;
  onSubmit: () => void;
  onLoadRecord: (rec: SavedResultRecord) => void;
  onDeleteRecord: (id: string) => void;
}

export function HomeLanding({
  mode,
  singleName,
  singleDob,
  maleName,
  maleDob,
  femaleName,
  femaleDob,
  eventDate,
  eventType,
  hijriOffset,
  error,
  history,
  onChangeMode,
  onChangeSingleName,
  onChangeSingleDob,
  onChangeMaleName,
  onChangeMaleDob,
  onChangeFemaleName,
  onChangeFemaleDob,
  onChangeEventDate,
  onChangeEventType,
  onSubmit,
  onLoadRecord,
  onDeleteRecord,
}: HomeLandingProps) {
  const eventPreview = useMemo(() => {
    if (!eventDate) return null;
    const hijri = toMalaysiaHijri(eventDate, hijriOffset);
    const weton = getWeton(eventDate);
    return { hijri, weton };
  }, [eventDate, hijriOffset]);

  return (
    <div className="space-y-6 animate-fade-in py-2 sm:py-6">
      {/* Intro Minimalis */}
      <div className="text-center space-y-2 max-w-md mx-auto">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
          {mode === 'peristiwa' ? (
            <>
              Semak tarikh &amp; peristiwa,
              <br />
              <span className="text-lavender-500 dark:text-lavender-300">
                dengan lebih yakin.
              </span>
            </>
          ) : (
            <>
              Kenali diri,
              <br />
              <span className="text-lavender-500 dark:text-lavender-300">
                dalam satu klik.
              </span>
            </>
          )}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
          {mode === 'peristiwa'
            ? 'Falak Hijri Malaysia, Ketika Bintang Tujuh, Primbon Hari Baik, Fengshui & ramalan tahunan dalam satu paparan luar talian.'
            : 'Gabungan Metafizik, Primbon, Matrix Destiny, Zodiak & Pati Rahsia dalam paparan ringkas yang mudah difahami.'}
        </p>
      </div>

      {/* Segmented Pill Control: Seorang | Pasangan | Peristiwa */}
      <div className="max-w-md mx-auto">
        <div
          role="tablist"
          aria-label="Pilih mod analisis"
          className="grid grid-cols-3 p-1.5 rounded-full bg-slate-200/70 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60 gap-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'seorang'}
            onClick={() => onChangeMode('seorang')}
            className={`min-h-[44px] px-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap flex items-center justify-center gap-1.5 transition-all ${
              mode === 'seorang'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span>Seorang</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'pasangan'}
            onClick={() => onChangeMode('pasangan')}
            className={`min-h-[44px] px-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap flex items-center justify-center gap-1.5 transition-all ${
              mode === 'pasangan'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span>Pasangan</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'peristiwa'}
            onClick={() => onChangeMode('peristiwa')}
            className={`min-h-[44px] px-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap flex items-center justify-center gap-1.5 transition-all ${
              mode === 'peristiwa'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <CalendarDays className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span>Peristiwa</span>
          </button>
        </div>
      </div>

      {/* Kad Borang Glassmorphism */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        className="max-w-md mx-auto glass-card rounded-3xl p-5 sm:p-6 shadow-sm space-y-5"
      >
        {mode === 'seorang' ? (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="home-single-name"
                className="text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center justify-between"
              >
                <span>Nama</span>
                <span className="font-normal text-slate-400 dark:text-slate-500">
                  Tidak wajib
                </span>
              </label>
              <input
                id="home-single-name"
                type="text"
                dir="auto"
                value={singleName}
                onChange={(e) => onChangeSingleName(e.target.value)}
                placeholder="Cth: Aiman"
                className="w-full min-h-[48px] rounded-2xl bg-cream dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-4 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-lavender-400"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="home-single-dob"
                className="text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center justify-between"
              >
                <span>Tarikh Lahir</span>
                <span className="font-normal text-lavender-600 dark:text-lavender-300">
                  Wajib
                </span>
              </label>
              <input
                id="home-single-dob"
                type="date"
                required
                value={singleDob}
                onChange={(e) => onChangeSingleDob(e.target.value)}
                className="w-full min-h-[48px] rounded-2xl bg-cream dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-4 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-lavender-400 dark:[color-scheme:dark]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              <span>Cuba contoh:</span>
              <button
                type="button"
                onClick={() => onChangeSingleDob('1987-06-26')}
                className="px-2.5 py-1 rounded-full bg-lavender-50 dark:bg-violet-950/60 text-lavender-600 dark:text-violet-300 font-semibold tabular-nums hover:bg-lavender-100 transition-colors"
              >
                26/06/1987
              </button>
              <button
                type="button"
                onClick={() => onChangeSingleDob('1997-12-29')}
                className="px-2.5 py-1 rounded-full bg-sage-50 dark:bg-emerald-950/60 text-sage-700 dark:text-emerald-300 font-semibold tabular-nums hover:bg-sage-100 transition-colors"
              >
                29/12/1997
              </button>
            </div>
          </div>
        ) : mode === 'pasangan' ? (
          <div className="space-y-5">
            {/* Seksyen Lelaki */}
            <div className="space-y-3 rounded-2xl bg-lavender-50/60 dark:bg-violet-950/25 border border-lavender-200/70 dark:border-violet-800/40 p-4">
              <p className="text-xs font-bold text-lavender-600 dark:text-lavender-300 uppercase tracking-wider">
                Lelaki
              </p>
              <div className="space-y-2.5">
                <input
                  type="text"
                  dir="auto"
                  aria-label="Nama Lelaki (Tidak wajib)"
                  value={maleName}
                  onChange={(e) => onChangeMaleName(e.target.value)}
                  placeholder="Nama lelaki (cth: Aiman) — tidak wajib"
                  className="w-full min-h-[46px] rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-3.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-lavender-400"
                />
                <input
                  type="date"
                  required
                  aria-label="Tarikh Lahir Lelaki"
                  value={maleDob}
                  onChange={(e) => onChangeMaleDob(e.target.value)}
                  className="w-full min-h-[46px] rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-lavender-400 dark:[color-scheme:dark]"
                />
              </div>
            </div>

            {/* Seksyen Perempuan */}
            <div className="space-y-3 rounded-2xl bg-peach-50/80 dark:bg-orange-950/25 border border-peach-200/70 dark:border-orange-800/40 p-4">
              <p className="text-xs font-bold text-peach-600 dark:text-peach-300 uppercase tracking-wider">
                Perempuan
              </p>
              <div className="space-y-2.5">
                <input
                  type="text"
                  dir="auto"
                  aria-label="Nama Perempuan (Tidak wajib)"
                  value={femaleName}
                  onChange={(e) => onChangeFemaleName(e.target.value)}
                  placeholder="Nama perempuan (cth: Alya) — tidak wajib"
                  className="w-full min-h-[46px] rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-3.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-peach-300"
                />
                <input
                  type="date"
                  required
                  aria-label="Tarikh Lahir Perempuan"
                  value={femaleDob}
                  onChange={(e) => onChangeFemaleDob(e.target.value)}
                  className="w-full min-h-[46px] rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-peach-300 dark:[color-scheme:dark]"
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Medan 1: Tarikh Pilihan */}
            <div className="space-y-1.5">
              <label
                htmlFor="home-event-date"
                className="text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center justify-between"
              >
                <span>Tarikh Pilihan</span>
                <span className="font-normal text-lavender-600 dark:text-lavender-300">
                  Wajib
                </span>
              </label>
              <input
                id="home-event-date"
                type="date"
                required
                value={eventDate}
                onChange={(e) => onChangeEventDate(e.target.value)}
                className="w-full min-h-[48px] rounded-2xl bg-cream dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-4 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-lavender-400 dark:[color-scheme:dark]"
              />
              <div className="flex flex-wrap items-center gap-1.5 pt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                <span>Pantas:</span>
                <button
                  type="button"
                  onClick={() => onChangeEventDate(getLocalIsoDate(0))}
                  className="px-2.5 py-1 rounded-full bg-lavender-50 dark:bg-violet-950/60 text-lavender-600 dark:text-violet-300 font-semibold hover:bg-lavender-100 transition-colors"
                >
                  Hari Ini
                </button>
                <button
                  type="button"
                  onClick={() => onChangeEventDate(getLocalIsoDate(1))}
                  className="px-2.5 py-1 rounded-full bg-sage-50 dark:bg-emerald-950/60 text-sage-700 dark:text-emerald-300 font-semibold hover:bg-sage-100 transition-colors"
                >
                  Esok
                </button>
                <button
                  type="button"
                  onClick={() => onChangeEventDate(getLocalIsoDate(7))}
                  className="px-2.5 py-1 rounded-full bg-peach-50 dark:bg-orange-950/60 text-peach-600 dark:text-orange-300 font-semibold hover:bg-peach-100 transition-colors"
                >
                  +7 Hari
                </button>
              </div>
            </div>

            {/* Medan 2: Jenis Peristiwa / Hajat */}
            <div className="space-y-1.5">
              <label
                htmlFor="home-event-type"
                className="text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center justify-between"
              >
                <span>Jenis Peristiwa / Hajat</span>
                <span className="font-normal text-slate-400 dark:text-slate-500">
                  Pilihan
                </span>
              </label>
              <select
                id="home-event-type"
                value={eventType}
                onChange={(e) => onChangeEventType(e.target.value as EventType)}
                className="w-full min-h-[48px] rounded-2xl bg-cream dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-4 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-lavender-400"
              >
                {EVENT_TYPE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Pratonton Segera Hijri Malaysia & Weton */}
            {eventPreview && (
              <div className="rounded-2xl bg-lavender-50/75 dark:bg-violet-950/30 border border-lavender-200/70 dark:border-violet-800/40 px-3.5 py-2.5 flex items-center justify-between gap-2 text-[11px]">
                <div className="min-w-0">
                  <p className="font-bold text-lavender-700 dark:text-lavender-300 tabular-nums truncate">
                    {eventPreview.hijri.formatted}
                  </p>
                  <p className="text-slate-500 dark:text-slate-400 truncate">
                    Takwim Hijri Malaysia (Luar Talian)
                  </p>
                </div>
                {eventPreview.weton && (
                  <span className="px-2.5 py-1 rounded-full bg-white/90 dark:bg-slate-900/70 text-slate-700 dark:text-slate-200 font-bold whitespace-nowrap shrink-0 tabular-nums">
                    {eventPreview.weton.hari} {eventPreview.weton.pasaran}
                  </span>
                )}
              </div>
            )}
          </div>
        )}

        {error && (
          <p className="text-xs font-medium text-rose-600 dark:text-rose-400 text-center">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full min-h-[54px] rounded-2xl bg-gradient-to-r from-lavender-500 via-lavender-400 to-indigo-400 hover:opacity-95 active:scale-[0.99] text-white text-base font-bold shadow-md shadow-lavender-400/25 flex items-center justify-center gap-2 transition-all"
        >
          Lihat Hasil
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      {/* Sejarah Hasil Disimpan */}
      {history.length > 0 && (
        <div className="max-w-md mx-auto space-y-2.5 pt-2">
          <div className="flex items-center gap-1.5 px-1">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
              Simpanan Terakhir
            </p>
          </div>
          <div className="space-y-2">
            {history.slice(0, 5).map((rec) => (
              <div
                key={rec.id}
                className="glass-card rounded-2xl px-4 py-2.5 flex items-center justify-between gap-2"
              >
                <button
                  type="button"
                  onClick={() => onLoadRecord(rec)}
                  className="text-left min-w-0 flex-1 py-0.5"
                >
                  <p className="text-sm font-bold text-slate-800 dark:text-white truncate">
                    {rec.label}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums truncate">
                    {rec.sublabel}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteRecord(rec.id)}
                  aria-label={`Padam ${rec.label}`}
                  className="min-h-[38px] min-w-[38px] rounded-xl flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
