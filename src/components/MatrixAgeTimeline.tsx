import React, { useMemo, useState } from 'react';
import {
  Clock,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Compass,
  Filter,
  Calendar,
} from 'lucide-react';
import {
  buildAgeTimeline,
  getCurrentAge,
  type AgeTimelineItem,
  type MatrixDestinyResult,
} from '../utils/matrixDestiny';

interface MatrixAgeTimelineProps {
  matrix: MatrixDestinyResult;
  day: number;
  month: number;
  year: number;
}

type TimelineFilter = 'semua' | 'lepas10' | 'semasa' | 'depan10';

const FILTERS: Array<{ id: TimelineFilter; label: string }> = [
  { id: 'semua', label: 'Semua (0–80)' },
  { id: 'lepas10', label: '10 Tahun Lepas' },
  { id: 'semasa', label: 'Umur Semasa' },
  { id: 'depan10', label: '10 Tahun Akan Datang' },
];

export const MatrixAgeTimeline: React.FC<MatrixAgeTimelineProps> = ({
  matrix,
  day,
  month,
  year,
}) => {
  const [filter, setFilter] = useState<TimelineFilter>('semua');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const currentYear = new Date().getFullYear();
  const currentAge = useMemo(() => getCurrentAge(day, month, year), [day, month, year]);

  const timeline = useMemo(
    () => buildAgeTimeline(matrix, currentAge),
    [matrix, currentAge],
  );

  const currentItem = useMemo(
    () => timeline.find((item) => item.phase === 'semasa') ?? timeline[0],
    [timeline],
  );

  const filteredItems = useMemo(() => {
    if (filter === 'semua') return timeline;
    if (filter === 'lepas10') {
      const start = Math.max(0, currentAge - 10);
      return timeline.filter((item) => item.age >= start && item.age <= currentAge);
    }
    if (filter === 'semasa') {
      return timeline.filter(
        (item) => item.phase === 'semasa' || (item.age >= currentAge - 2.5 && item.age <= currentAge + 2.5),
      );
    }
    const end = Math.min(80, currentAge + 10);
    return timeline.filter((item) => item.age >= currentAge && item.age <= end);
  }, [filter, timeline, currentAge]);

  const stats = useMemo(() => {
    let silam = 0;
    let semasa = 0;
    let depan = 0;
    for (const item of timeline) {
      if (item.phase === 'silam') silam++;
      else if (item.phase === 'semasa') semasa++;
      else depan++;
    }
    return { silam, semasa, depan, total: timeline.length };
  }, [timeline]);

  return (
    <div className="space-y-4">
      {/* Ringkasan Umur Semasa */}
      <div className="bg-gradient-to-br from-lavender-50 via-white to-amber-50 border border-amber-300/80 rounded-2xl p-4 sm:p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-lavender-500 to-amber-500 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700 bg-amber-100 border border-amber-300 px-2 py-0.5 rounded-full">
                  Fasa Semasa · {currentYear}
                </span>
                <span className="text-xs font-semibold text-navy-900">
                  Umur {currentAge} tahun
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-navy-900 mt-1">
                {currentItem
                  ? `Arcana ${currentItem.value}: ${currentItem.arcana.nama_melayu}`
                  : 'Garis Masa Kehidupan'}
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                {currentItem
                  ? `Sela aktif: ${currentItem.label} · ${currentItem.title}`
                  : `Dikira daripada tarikh lahir ${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year}`}
              </p>
            </div>
          </div>

          {currentItem && (
            <div className="w-12 h-12 rounded-full bg-white border-2 border-amber-400 flex items-center justify-center text-lg font-black text-navy-900 shadow-sm shrink-0">
              {currentItem.value}
            </div>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-amber-200/70">
          <div className="bg-white/80 rounded-xl p-2.5 text-center border border-slate-200/80">
            <p className="text-[11px] font-medium text-slate-500">Masa Silam</p>
            <p className="text-sm font-extrabold text-slate-700 mt-0.5">{stats.silam} sela</p>
          </div>
          <div className="bg-amber-50 rounded-xl p-2.5 text-center border border-amber-300">
            <p className="text-[11px] font-semibold text-amber-800">Fasa Semasa</p>
            <p className="text-sm font-extrabold text-amber-900 mt-0.5">{stats.semasa} sela</p>
          </div>
          <div className="bg-white/80 rounded-xl p-2.5 text-center border border-slate-200/80">
            <p className="text-[11px] font-medium text-slate-500">Masa Depan</p>
            <p className="text-sm font-extrabold text-lavender-700 mt-0.5">{stats.depan} sela</p>
          </div>
        </div>
      </div>

      {/* Penapis Pantas */}
      <div className="bg-white border border-slate-200 rounded-2xl p-3 shadow-sm">
        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2 px-1">
          <Filter className="w-3.5 h-3.5" />
          Penapis Sela Umur ({filteredItems.length}/{stats.total} titik)
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                  active
                    ? 'bg-navy-900 text-white border-navy-900 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Senarai Garis Masa 0-80 Tahun */}
      <div className="space-y-2.5">
        {filteredItems.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center text-sm text-slate-500">
            Tiada sela umur dalam julat penapis ini untuk umur semasa {currentAge} tahun.
          </div>
        ) : (
          filteredItems.map((item) => {
            const isCurrent = item.phase === 'semasa';
            const isPast = item.phase === 'silam';
            const isOpen = expandedId === item.id || isCurrent;

            const cardClass = isCurrent
              ? 'bg-gradient-to-br from-lavender-50 to-amber-50 border-amber-400 ring-2 ring-amber-200/70'
              : isPast
                ? 'bg-slate-50/90 border-slate-200'
                : 'bg-white border-slate-200 hover:border-lavender-300';

            const badgeClass = isCurrent
              ? 'bg-amber-400 text-navy-900 border-amber-500'
              : isPast
                ? 'bg-slate-200 text-slate-700 border-slate-300'
                : 'bg-lavender-100 text-lavender-800 border-lavender-200';

            const badgeLabel = isCurrent
              ? 'Fasa Semasa'
              : isPast
                ? 'Masa Silam'
                : 'Masa Depan';

            return (
              <TimelineCard
                key={item.id}
                item={item}
                isOpen={isOpen}
                cardClass={cardClass}
                badgeClass={badgeClass}
                badgeLabel={badgeLabel}
                onToggle={() => setExpandedId(expandedId === item.id ? null : item.id)}
              />
            );
          })
        )}
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 text-[11px] leading-relaxed text-slate-600">
        <strong className="text-navy-900">Kaedah Pengiraan:</strong> Semua 9 bucu utama (0, 10, 20, 30, 40, 50, 60, 70, 80 tahun) serta 56 titik perimeter oktagram (termasuk titik tengah 5, 15, 25, 35, 45, 55, 65, 75 dan pecahan sela 1.25 / 2.5 tahun) dikira menggunakan rumus <code className="font-mono font-semibold">reduceTo22(Titik A + Titik B)</code> berdasarkan rujukan Matrix Destiny tempatan.
      </div>
    </div>
  );
};

interface TimelineCardProps {
  item: AgeTimelineItem;
  isOpen: boolean;
  cardClass: string;
  badgeClass: string;
  badgeLabel: string;
  onToggle: () => void;
}

const TimelineCard: React.FC<TimelineCardProps> = ({
  item,
  isOpen,
  cardClass,
  badgeClass,
  badgeLabel,
  onToggle,
}) => {
  const isCurrent = item.phase === 'semasa';
  const nodeClass = isCurrent
    ? 'bg-amber-400 text-navy-900 border-amber-500 ring-2 ring-lavender-300'
    : item.isMajor
      ? 'bg-navy-900 text-white border-navy-900'
      : item.isMid5
        ? 'bg-lavender-600 text-white border-lavender-700'
        : 'bg-white text-navy-900 border-slate-300';

  return (
    <div className={`rounded-2xl border transition-all overflow-hidden ${cardClass}`}>
      <button
        type="button"
        onClick={onToggle}
        className="w-full p-3.5 sm:p-4 flex items-center gap-3 text-left cursor-pointer"
      >
        <div
          className={`w-10 h-10 rounded-full border flex items-center justify-center text-sm font-black shrink-0 ${nodeClass}`}
        >
          {item.value}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs sm:text-sm font-extrabold text-navy-900">
              {item.label}
            </span>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${badgeClass}`}>
              {badgeLabel}
            </span>
            {item.isMajor && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-navy-900 text-white">
                Bucu Utama
              </span>
            )}
            {!item.isMajor && item.isMid5 && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-lavender-100 text-lavender-800 border border-lavender-200">
                Titik Tengah
              </span>
            )}
          </div>
          <p className="text-xs font-semibold text-slate-700 mt-0.5 truncate">
            Arcana {item.value}: {item.arcana.nama_melayu}
            <span className="font-normal text-slate-500"> · {item.title}</span>
          </p>
        </div>

        <div className="shrink-0 text-slate-400">
          {isCurrent ? (
            <Sparkles className="w-4 h-4 text-amber-600" />
          ) : (
            <Clock className="w-4 h-4" />
          )}
        </div>
      </button>

      {isOpen && (
        <div className="px-3.5 sm:px-4 pb-4 pt-1 border-t border-slate-200/70 space-y-2.5">
          <div className="flex flex-wrap gap-1.5 pt-2">
            {(() => {
              const rawKw = item.arcana.kata_kunci;
              const keywords: string[] = Array.isArray(rawKw)
                ? rawKw
                : String(rawKw || '')
                    .split(',')
                    .map((s) => s.trim())
                    .filter(Boolean);
              return keywords.slice(0, 4).map((kw: string) => (
                <span
                  key={kw}
                  className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/90 text-slate-600 border border-slate-200"
                >
                  {kw}
                </span>
              ));
            })()}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <div className="bg-emerald-50/90 border border-emerald-200 rounded-xl p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-800 mb-1">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                Tenaga Positif
              </div>
              <p className="text-xs leading-relaxed text-emerald-950 line-clamp-4">
                {item.arcana.tenaga_positif}
              </p>
            </div>

            <div className="bg-rose-50/90 border border-rose-200 rounded-xl p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-rose-800 mb-1">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                Cabaran / Ujian (Negatif)
              </div>
              <p className="text-xs leading-relaxed text-rose-950 line-clamp-4">
                {item.arcana.tenaga_negatif}
              </p>
            </div>

            <div className="bg-amber-50/90 border border-amber-200 rounded-xl p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-800 mb-1">
                <Compass className="w-3.5 h-3.5 shrink-0" />
                Panduan Tindakan
              </div>
              <p className="text-xs leading-relaxed text-amber-950 line-clamp-4">
                {item.arcana.tugasan_karmik}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
