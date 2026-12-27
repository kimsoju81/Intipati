import { BookOpen, Star } from 'lucide-react';
import {
  USIA_5_CATEGORIES,
  type JodohLengkapResult,
  type UsiaPerkahwinanPhase,
} from '../utils/primbon';

interface PrimbonJodohPanelProps {
  result: JodohLengkapResult;
  label1?: string;
  label2?: string;
}

const USIA_COLOR_CLASS: Record<UsiaPerkahwinanPhase['warna'], string> = {
  emerald:
    'bg-emerald-50/85 dark:bg-emerald-950/35 border-emerald-200/80 dark:border-emerald-800/50 text-emerald-900 dark:text-emerald-200',
  amber:
    'bg-amber-50/85 dark:bg-amber-950/35 border-amber-200/80 dark:border-amber-800/50 text-amber-900 dark:text-amber-200',
  lavender:
    'bg-lavender-50/85 dark:bg-violet-950/35 border-lavender-200/80 dark:border-violet-800/50 text-violet-900 dark:text-violet-200',
  rose:
    'bg-rose-50/85 dark:bg-rose-950/35 border-rose-200/80 dark:border-rose-800/50 text-rose-900 dark:text-rose-200',
  slate:
    'bg-slate-50/90 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-700/70 text-slate-800 dark:text-slate-200',
};

const USIA_BADGE_CLASS: Record<UsiaPerkahwinanPhase['warna'], string> = {
  emerald: 'bg-emerald-100 dark:bg-emerald-900/70 text-emerald-800 dark:text-emerald-200',
  amber: 'bg-amber-100 dark:bg-amber-900/70 text-amber-800 dark:text-amber-200',
  lavender: 'bg-lavender-100 dark:bg-violet-900/70 text-violet-800 dark:text-violet-200',
  rose: 'bg-rose-100 dark:bg-rose-900/70 text-rose-700 dark:text-rose-200',
  slate: 'bg-slate-200/80 dark:bg-slate-700/80 text-slate-700 dark:text-slate-200',
};

function getScoreBadgeClass(bintang: number): string {
  if (bintang >= 4) {
    return 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300';
  }
  if (bintang === 3) {
    return 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300';
  }
  return 'bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300';
}

function StarRow({ count, size = 'sm' }: { count: number; size?: 'sm' | 'md' }) {
  const iconClass = size === 'md' ? 'w-3.5 h-3.5' : 'w-3 h-3';
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${count} daripada 5 bintang`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`${iconClass} ${
            n <= count
              ? 'fill-amber-400 text-amber-500'
              : 'text-slate-300 dark:text-slate-600'
          }`}
        />
      ))}
    </span>
  );
}

export function PrimbonJodohPanel({
  result,
  label1 = 'Lelaki',
  label2 = 'Perempuan',
}: PrimbonJodohPanelProps) {
  return (
    <div className="space-y-4">
      {/* Ringkasan Weton & Skor Keseluruhan */}
      <div className="rounded-2xl bg-sage-50/80 dark:bg-emerald-950/30 border border-sage-200/70 dark:border-emerald-800/40 p-3.5 space-y-2">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <p className="text-xs font-bold text-slate-900 dark:text-white tabular-nums">
            Jumlah Neptu: {result.w1.neptuJumlah} + {result.w2.neptuJumlah} = {result.jumlah}
          </p>
          <div className="flex items-center gap-1.5">
            <StarRow count={Math.round(result.skorPurata)} size="md" />
            <span className="text-xs font-extrabold text-slate-800 dark:text-slate-100 tabular-nums">
              {result.skorPurata.toFixed(1)}/5
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-slate-600 dark:text-slate-300 tabular-nums">
          <p>
            {label1}:{' '}
            <strong className="text-slate-900 dark:text-white">
              {result.w1.hari} {result.w1.pasaran}
            </strong>{' '}
            ({result.w1.neptuHari} + {result.w1.neptuPasaran} = {result.w1.neptuJumlah})
          </p>
          <p>
            {label2}:{' '}
            <strong className="text-slate-900 dark:text-white">
              {result.w2.hari} {result.w2.pasaran}
            </strong>{' '}
            ({result.w2.neptuHari} + {result.w2.neptuPasaran} = {result.w2.neptuJumlah})
          </p>
        </div>

        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed pt-0.5">
          {result.ringkasanKeseluruhan}
        </p>
      </div>

      {/* 7 Kaedah Petung Jodoh */}
      <div className="space-y-2.5">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          7 Kaedah Petung Jodoh (Kitab Betaljemur Adammakna)
        </p>
        <div className="grid grid-cols-1 gap-2.5">
          {result.kaedah.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-white/85 dark:bg-slate-900/55 border border-slate-200/70 dark:border-slate-700/70 p-3.5 space-y-1.5"
            >
              <div className="flex items-start justify-between gap-2.5">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 dark:text-white">
                    {item.tajuk}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
                    {item.rumus} · {item.bakiLabel}
                  </p>
                </div>
                <div className="text-right shrink-0 space-y-1">
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${getScoreBadgeClass(
                      item.bintang,
                    )}`}
                  >
                    {item.kategori}
                  </span>
                  <div className="flex items-center justify-end gap-1">
                    <StarRow count={item.bintang} />
                    <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                      {item.bintang}/5
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.huraian}
              </p>
            </div>
          ))}
        </div>

        {/* Rujukan Silang: Petungan Pitu / Pancasudha (Jumlah % 7) */}
        <div className="rounded-2xl bg-lavender-50/75 dark:bg-violet-950/30 border border-lavender-200/80 dark:border-violet-800/50 p-3.5 space-y-1.5">
          <div className="flex items-start justify-between gap-2.5">
            <div className="min-w-0 flex items-start gap-2">
              <BookOpen className="w-3.5 h-3.5 text-lavender-700 dark:text-violet-300 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  {result.petunganPitu.tajuk}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  {result.petunganPitu.rumus} · {result.petunganPitu.bakiLabel}
                </p>
              </div>
            </div>
            <div className="text-right shrink-0 space-y-1">
              <span
                className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${getScoreBadgeClass(
                  result.petunganPitu.bintang,
                )}`}
              >
                {result.petunganPitu.kategori}
              </span>
              <div className="flex items-center justify-end gap-1">
                <StarRow count={result.petunganPitu.bintang} />
                <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                  {result.petunganPitu.bintang}/5
                </span>
              </div>
            </div>
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            {result.petunganPitu.huraian}
          </p>
        </div>
      </div>

      {/* Ramalan Usia Perkahwinan 0–70 Tahun (5 Kategori Tepat) */}
      <div className="space-y-2.5 pt-1">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Ramalan Mengikut Usia Perkahwinan (0–70 Tahun)
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            14 fasa lima tahunan dengan 5 kategori tepat (Sri, Lungguh, Gedong, Petek, Pati) berdasarkan jumlah neptu {result.jumlah}
          </p>
        </div>

        {/* Petunjuk 5 Kategori */}
        <div className="flex flex-wrap gap-1.5">
          {USIA_5_CATEGORIES.map((cat) => (
            <span
              key={cat.kategori}
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${USIA_BADGE_CLASS[cat.warna]}`}
            >
              <strong>{cat.kategori}</strong>: {cat.maksudRingkas}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {result.usiaPerkahwinan.map((fasa) => (
            <div
              key={fasa.julat}
              className={`rounded-2xl border p-3 space-y-1 ${USIA_COLOR_CLASS[fasa.warna]}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold tabular-nums">
                  {fasa.julat}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${USIA_BADGE_CLASS[fasa.warna]}`}
                >
                  {fasa.kategori}
                </span>
              </div>
              <p className="text-[11px] leading-relaxed opacity-90">
                {fasa.huraian}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
