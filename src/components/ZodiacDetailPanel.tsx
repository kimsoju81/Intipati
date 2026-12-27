import { useMemo, useState } from 'react';
import {
  Briefcase,
  GraduationCap,
  Heart,
  Palette,
  ShieldAlert,
  Sparkles,
  User,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  getDailyForecast,
  getYearlyForecast,
  getLocalIsoDate,
  type ZodiacEntry,
} from '../utils/zodiak';

export type ZodiacDetailTab =
  | 'personaliti'
  | 'jodoh'
  | 'kerjaya'
  | 'pendidikan'
  | 'sosial'
  | 'kawan'
  | 'musuh'
  | 'warna';

const DETAIL_TABS: Array<{
  id: ZodiacDetailTab;
  label: string;
  icon: typeof User;
}> = [
  { id: 'personaliti', label: 'Personaliti', icon: User },
  { id: 'jodoh', label: 'Jodoh & Intim', icon: Heart },
  { id: 'kerjaya', label: 'Kerjaya', icon: Briefcase },
  { id: 'pendidikan', label: 'Pendidikan', icon: GraduationCap },
  { id: 'sosial', label: 'Sosial', icon: Users },
  { id: 'kawan', label: 'Kawan', icon: UserCheck },
  { id: 'musuh', label: 'Musuh', icon: ShieldAlert },
  { id: 'warna', label: 'Warna', icon: Palette },
];

interface ZodiacDetailPanelProps {
  entry: ZodiacEntry;
  extraMeta?: string;
  compact?: boolean;
}

export function ZodiacDetailPanel({
  entry,
  extraMeta,
  compact = false,
}: ZodiacDetailPanelProps) {
  const [activeTab, setActiveTab] = useState<ZodiacDetailTab>('personaliti');
  const [forecastMode, setForecastMode] = useState<'today' | 'tomorrow' | '2026' | '2027'>('today');

  const todayIso = useMemo(() => getLocalIsoDate(0), []);
  const tomorrowIso = useMemo(() => getLocalIsoDate(1), []);
  const activeDateIso = forecastMode === 'tomorrow' ? tomorrowIso : todayIso;

  const forecast = useMemo(
    () => getDailyForecast(entry.id, activeDateIso),
    [entry.id, activeDateIso],
  );

  const yearlyForecast = useMemo(
    () =>
      forecastMode === '2026' || forecastMode === '2027'
        ? getYearlyForecast(entry.id, Number(forecastMode))
        : null,
    [entry.id, forecastMode],
  );

  return (
    <div className="space-y-3.5">
      {/* Kepala Ringkas Zodiak */}
      <div className="rounded-2xl bg-cream dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70 p-4 flex items-start justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-wider text-lavender-600 dark:text-lavender-300">
            {entry.elemen} · Simbol {entry.simbol}
          </p>
          <h3 className={`${compact ? 'text-base' : 'text-lg'} font-extrabold text-slate-900 dark:text-white leading-snug`}>
            {entry.nama}
          </h3>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {entry.tahun_berkaitan ? `Tahun: ${entry.tahun_berkaitan}` : entry.julat_tarikh}
          </p>
          {extraMeta && (
            <p className="text-[11px] font-medium text-sage-700 dark:text-emerald-300">
              {extraMeta}
            </p>
          )}
        </div>
        <div className="flex items-center gap-1 shrink-0 pt-0.5">
          {entry.warna_sesuai.slice(0, 3).map((w) => (
            <span
              key={w.nama}
              title={w.nama}
              className="w-5 h-5 rounded-full border border-slate-300/80 dark:border-slate-600 shadow-xs"
              style={{ backgroundColor: w.hex }}
            />
          ))}
        </div>
      </div>

      {/* Bar Tab Aspek */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        {DETAIL_TABS.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`shrink-0 min-h-[38px] px-3 rounded-full text-[11px] font-bold border flex items-center gap-1.5 transition-all whitespace-nowrap ${
                active
                  ? 'bg-slate-900 text-white border-slate-900 dark:bg-lavender-500 dark:border-lavender-500'
                  : 'bg-white/80 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-lavender-300'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              {label}
            </button>
          );
        })}
      </div>

      {/* Isi Tab */}
      <div className="rounded-2xl bg-white/85 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-700/70 p-4 text-xs text-slate-700 dark:text-slate-300 leading-relaxed space-y-2.5">
        {activeTab === 'personaliti' && (
          <>
            <p>
              <strong className="text-slate-900 dark:text-white">Sifat Teras:</strong>{' '}
              {entry.personaliti_diri.teras}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <div className="rounded-xl bg-sage-50/70 dark:bg-emerald-950/25 border border-sage-200/70 dark:border-emerald-800/40 p-3">
                <p className="font-bold text-sage-700 dark:text-emerald-300 mb-0.5">
                  Kekuatan
                </p>
                <p>{entry.personaliti_diri.kekuatan}</p>
              </div>
              <div className="rounded-xl bg-rose-50/60 dark:bg-rose-950/25 border border-rose-200/70 dark:border-rose-800/40 p-3">
                <p className="font-bold text-rose-700 dark:text-rose-300 mb-0.5">
                  Perlu Diwaspadai
                </p>
                <p>{entry.personaliti_diri.kelemahan}</p>
              </div>
            </div>
          </>
        )}

        {activeTab === 'jodoh' && (
          <>
            <p>
              <strong className="text-slate-900 dark:text-white">Pasangan Serasi:</strong>{' '}
              {entry.ramalan_jodoh.pasangan_serasi}
            </p>
            <p>
              <strong className="text-slate-900 dark:text-white">Gaya Percintaan:</strong>{' '}
              {entry.ramalan_jodoh.gaya_percintaan}
            </p>
            <div className="rounded-xl bg-rose-50/60 dark:bg-rose-950/25 border border-rose-200/70 dark:border-rose-800/40 p-3">
              <p className="font-bold text-rose-600 dark:text-rose-300 mb-0.5 flex items-center gap-1">
                <Heart className="w-3.5 h-3.5" /> Keserasian Intim &amp; Emosi
              </p>
              <p>{entry.ramalan_jodoh.keserasian_intim}</p>
            </div>
          </>
        )}

        {activeTab === 'kerjaya' && (
          <>
            <p>
              <strong className="text-slate-900 dark:text-white">Bidang Sesuai:</strong>{' '}
              {entry.kerjaya.bidang_sesuai}
            </p>
            <p>
              <strong className="text-slate-900 dark:text-white">Gaya Bekerja:</strong>{' '}
              {entry.kerjaya.gaya_bekerja}
            </p>
          </>
        )}

        {activeTab === 'pendidikan' && (
          <>
            <p>
              <strong className="text-slate-900 dark:text-white">Gaya Belajar:</strong>{' '}
              {entry.pendidikan.gaya_belajar}
            </p>
            <p>
              <strong className="text-slate-900 dark:text-white">Jurusan Sesuai:</strong>{' '}
              {entry.pendidikan.jurusan_sesuai}
            </p>
          </>
        )}

        {activeTab === 'sosial' && (
          <p>{entry.sosial}</p>
        )}

        {activeTab === 'kawan' && (
          <p>
            <strong className="text-slate-900 dark:text-white">Sahabat Serasi:</strong>{' '}
            {entry.kawan}
          </p>
        )}

        {activeTab === 'musuh' && (
          <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/70 dark:border-amber-800/40 p-3">
            <p className="font-bold text-amber-800 dark:text-amber-300 mb-0.5">
              Potensi Konflik &amp; Cara Mengelakkan
            </p>
            <p>{entry.musuh}</p>
          </div>
        )}

        {activeTab === 'warna' && (
          <div className="space-y-2.5">
            <p className="font-bold text-slate-900 dark:text-white">
              Warna Tuah &amp; Harmoni
            </p>
            <div className="flex flex-wrap gap-2.5">
              {entry.warna_sesuai.map((w) => (
                <div
                  key={w.nama}
                  className="flex items-center gap-2 rounded-2xl bg-cream dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 px-3 py-2"
                >
                  <span
                    className="w-6 h-6 rounded-full border border-slate-300 dark:border-slate-600 shrink-0"
                    style={{ backgroundColor: w.hex }}
                  />
                  <div>
                    <p className="text-xs font-bold text-slate-800 dark:text-white leading-none">
                      {w.nama}
                    </p>
                    <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                      {w.hex}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Ramalan Harian & Tahunan (Deterministik Client-Side) */}
      <div className="rounded-2xl bg-lavender-50/70 dark:bg-violet-950/25 border border-lavender-200/70 dark:border-violet-800/40 p-4 space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-lavender-600 dark:text-lavender-300" />
            <p className="text-xs font-bold text-slate-900 dark:text-white">
              {yearlyForecast
                ? `Ramalan Tahunan ${yearlyForecast.year}`
                : `Ramalan Harian (${activeDateIso})`}
            </p>
          </div>
          <div className="inline-flex flex-wrap gap-0.5 p-0.5 rounded-2xl sm:rounded-full bg-white/80 dark:bg-slate-900/70 border border-lavender-200/80 dark:border-violet-800/60">
            {(
              [
                { id: 'today', label: 'Hari Ini' },
                { id: 'tomorrow', label: 'Esok' },
                { id: '2026', label: 'Tahun 2026' },
                { id: '2027', label: 'Tahun 2027' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setForecastMode(btn.id)}
                className={`min-h-[30px] px-2.5 sm:px-3 rounded-full text-[11px] font-bold transition-colors ${
                  forecastMode === btn.id
                    ? 'bg-lavender-500 text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {yearlyForecast ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <div className="sm:col-span-2 rounded-xl bg-white/85 dark:bg-slate-900/65 p-3 border border-amber-200/80 dark:border-amber-800/50">
              <p className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                Tema Utama Tahun {yearlyForecast.year}
              </p>
              <p className="text-slate-800 dark:text-slate-100 leading-relaxed mt-1 font-medium">
                {yearlyForecast.temaUtama}
              </p>
            </div>
            <div className="rounded-xl bg-white/80 dark:bg-slate-900/60 p-3 border border-white/70 dark:border-slate-800">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Kerjaya & Kewangan
              </p>
              <p className="text-slate-700 dark:text-slate-200 leading-relaxed mt-1">
                {yearlyForecast.kerjayaKewangan}
              </p>
            </div>
            <div className="rounded-xl bg-white/80 dark:bg-slate-900/60 p-3 border border-white/70 dark:border-slate-800">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Hubungan & Jodoh
              </p>
              <p className="text-slate-700 dark:text-slate-200 leading-relaxed mt-1">
                {yearlyForecast.hubunganJodoh}
              </p>
            </div>
            <div className="rounded-xl bg-white/80 dark:bg-slate-900/60 p-3 border border-white/70 dark:border-slate-800">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Kesihatan & Tenaga
              </p>
              <p className="text-slate-700 dark:text-slate-200 leading-relaxed mt-1">
                {yearlyForecast.kesihatanTenaga}
              </p>
            </div>
            <div className="rounded-xl bg-white/80 dark:bg-slate-900/60 p-3 border border-white/70 dark:border-slate-800">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Nasihat Tahunan
              </p>
              <p className="text-slate-700 dark:text-slate-200 leading-relaxed mt-1">
                {yearlyForecast.nasihatTahunan}
              </p>
            </div>
          </div>
        ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          <div className="rounded-xl bg-white/85 dark:bg-slate-900/60 p-3 space-y-0.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-lavender-600 dark:text-lavender-300">
              Aura &amp; Emosi
            </p>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              {forecast.aura}
            </p>
          </div>
          <div className="rounded-xl bg-white/85 dark:bg-slate-900/60 p-3 space-y-0.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-rose-500 dark:text-rose-300">
              Cinta &amp; Hubungan
            </p>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              {forecast.cinta}
            </p>
          </div>
          <div className="rounded-xl bg-white/85 dark:bg-slate-900/60 p-3 space-y-0.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-sage-700 dark:text-emerald-300">
              Kerjaya &amp; Rezeki
            </p>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              {forecast.kerjaya}
            </p>
          </div>
          <div className="rounded-xl bg-white/85 dark:bg-slate-900/60 p-3 space-y-1.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-peach-600 dark:text-peach-300">
              Warna Hari Ini &amp; Nasihat
            </p>
            <div className="flex items-center gap-2">
              <span
                className="w-4 h-4 rounded-full border border-slate-300 shrink-0"
                style={{ backgroundColor: forecast.warna.hex }}
              />
              <span className="font-bold text-slate-800 dark:text-white">
                {forecast.warna.nama}
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              {forecast.nasihat}
            </p>
          </div>
        </div>
        )}
      </div>
    </div>
  );
}
