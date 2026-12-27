import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Heart, DollarSign, Compass, BookOpen, CalendarClock } from 'lucide-react';
import {
  MATRIX_DESTINY_DATA,
  calculateMatrixDestiny,
  getArcanaInfo,
} from '../utils/matrixDestiny';
import { MatrixDestinySvg } from './MatrixDestinySvg';
import { MatrixAgeTimeline } from './MatrixAgeTimeline';

interface MatrixDestinySectionProps {
  day: number;
  month: number;
  year: number;
  onToast?: (msg: string) => void;
}

const QUICK_ZONES = [
  { key: 'E', short: 'Watak (E)' },
  { key: 'A', short: 'Potret (A)' },
  { key: 'B', short: 'Inti Pati (B)' },
  { key: 'C', short: 'Material (C)' },
  { key: 'D', short: 'Ekor Karma (D)' },
  { key: 'O', short: 'Hubungan' },
  { key: 'P', short: 'Kewangan' },
  { key: 'F_H', short: 'Garisan Lelaki' },
  { key: 'G_I', short: 'Garisan Perempuan' },
];

export function MatrixDestinySection({
  day,
  month,
  year,
  onToast,
}: MatrixDestinySectionProps) {
  const [selectedZone, setSelectedZone] = useState<string>('E');
  const [activeView, setActiveView] = useState<'rajah' | 'timeline'>('rajah');
  const [showDict, setShowDict] = useState(false);
  const [searchDict, setSearchDict] = useState('');

  const matrix = useMemo(
    () => calculateMatrixDestiny(day, month, year),
    [day, month, year],
  );

  const activeZoneInfo =
    MATRIX_DESTINY_DATA.zon_matriks[selectedZone] ??
    MATRIX_DESTINY_DATA.zon_matriks.E;

  const activeArcanaNumber = matrix.nodesMap[selectedZone] ?? matrix.E;
  const activeArcana = getArcanaInfo(activeArcanaNumber);

  const filteredArcana = useMemo(() => {
    const q = searchDict.trim().toLowerCase();
    if (!q) return MATRIX_DESTINY_DATA.arcana_22;
    return MATRIX_DESTINY_DATA.arcana_22.filter(
      (a) =>
        String(a.nombor) === q ||
        a.nama_melayu.toLowerCase().includes(q) ||
        a.nama_asal.toLowerCase().includes(q) ||
        a.kata_kunci.toLowerCase().includes(q),
    );
  }, [searchDict]);

  return (
    <div className="space-y-4">
      {/* Kepala Modul */}
      <div className="rounded-2xl bg-navy-900 text-white p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-gold-300 font-semibold">
              Oktagram Tenaga Peribadi
            </p>
            <h2 className="text-xl font-bold tracking-tight mt-0.5">
              Matrix Destiny
            </h2>
            <p className="text-xs text-slate-300 mt-1 tabular-nums">
              Tarikh lahir: <span className="text-white font-semibold">{matrix.formatted}</span> · Skala 1–22 Arcana
            </p>
          </div>
          <div className="text-right shrink-0">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
              Watak (E)
            </span>
            <span className="text-3xl font-extrabold text-gold-300 tabular-nums leading-none">
              {matrix.E}
            </span>
          </div>
        </div>
      </div>

      {/* Sub-Tab: Rajah Oktagram vs Garis Masa Umur */}
      <div
        role="tablist"
        aria-label="Paparan Matrix Destiny"
        className="grid grid-cols-2 gap-1.5 rounded-2xl bg-slate-100 p-1.5 border border-slate-200 no-print"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeView === 'rajah'}
          onClick={() => setActiveView('rajah')}
          className={`min-h-[42px] px-3 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 ${
            activeView === 'rajah'
              ? 'bg-navy-900 text-amber-300 shadow-xs'
              : 'text-slate-600 hover:text-navy-900 hover:bg-white/60'
          }`}
        >
          <Compass className="w-4 h-4 shrink-0" />
          <span>Rajah Oktagram</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeView === 'timeline'}
          onClick={() => setActiveView('timeline')}
          className={`min-h-[42px] px-3 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 ${
            activeView === 'timeline'
              ? 'bg-navy-900 text-amber-300 shadow-xs'
              : 'text-slate-600 hover:text-navy-900 hover:bg-white/60'
          }`}
        >
          <CalendarClock className="w-4 h-4 shrink-0" />
          <span>Garis Masa Umur</span>
        </button>
      </div>

      {activeView === 'rajah' ? (
        <>
      {/* Rajah SVG Interaktif */}
      <div className="rounded-2xl bg-white border border-slate-200 p-3 shadow-xs">
        <MatrixDestinySvg
          matrix={matrix}
          selectedZone={selectedZone}
          onSelectZone={setSelectedZone}
          onToast={onToast}
        />
      </div>

      {/* Butang Pintas Zon Utama */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {QUICK_ZONES.map((z) => {
          const isActive = selectedZone === z.key;
          return (
            <button
              key={z.key}
              type="button"
              onClick={() => setSelectedZone(z.key)}
              className={`shrink-0 min-h-[40px] px-3 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-navy-900 text-gold-300 border-navy-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {z.short}
              <span className="ml-1.5 opacity-80 tabular-nums">
                {matrix.nodesMap[z.key]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Panel Tafsiran Zon Terpilih */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs space-y-3 print-break-avoid">
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-600">
              {activeZoneInfo.nama}
            </p>
            <h3 className="text-lg font-bold text-navy-900 mt-0.5">
              Arcana {activeArcana.nombor}: {activeArcana.nama_melayu}
            </h3>
            <p className="text-xs text-slate-500">
              Istilah asal: {activeArcana.nama_asal} · {activeArcana.kata_kunci}
            </p>
          </div>
          <div className="w-11 h-11 rounded-full bg-gold-100 border border-gold-400 flex items-center justify-center shrink-0">
            <span className="text-lg font-extrabold text-navy-900 tabular-nums">
              {activeArcana.nombor}
            </span>
          </div>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">
          {activeZoneInfo.penerangan}
        </p>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-emerald-50/70 border border-emerald-200/80 p-3">
            <h4 className="text-xs font-bold text-emerald-900 uppercase tracking-wide">
              Tenaga Positif (+)
            </h4>
            <p className="text-xs text-emerald-950/90 leading-relaxed mt-1">
              {activeArcana.tenaga_positif}
            </p>
          </div>
          <div className="rounded-xl bg-rose-50/70 border border-rose-200/80 p-3">
            <h4 className="text-xs font-bold text-rose-900 uppercase tracking-wide">
              Tenaga Negatif (−)
            </h4>
            <p className="text-xs text-rose-950/90 leading-relaxed mt-1">
              {activeArcana.tenaga_negatif}
            </p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 pt-1">
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-navy-900 flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
              Kewangan & Kerjaya
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {activeArcana.kewangan_dan_kerjaya}
            </p>
          </div>
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-navy-900 flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 text-rose-600" />
              Hubungan
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {activeArcana.hubungan}
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-gold-50 border border-gold-200 p-3">
          <h4 className="text-xs font-bold text-navy-900">Tugasan Karmik</h4>
          <p className="text-xs text-slate-700 leading-relaxed mt-1">
            {activeArcana.tugasan_karmik}
          </p>
        </div>
      </div>

      {/* Ringkasan Destinasi & Ekor Karma */}
      <div className="grid gap-3 sm:grid-cols-2 print-break-avoid">
        <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2.5">
          <h3 className="text-sm font-bold text-navy-900 flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-gold-600" />
            Tiga Destinasi Utama
          </h3>
          <div className="divide-y divide-slate-100 text-xs">
            <div className="py-2 flex items-center justify-between gap-2">
              <div>
                <p className="font-semibold text-navy-900">Destinasi Pertama (0–40 thn)</p>
                <p className="text-[11px] text-slate-500 tabular-nums">
                  Langit {matrix.langit} + Bumi {matrix.bumi}
                </p>
              </div>
              <span className="text-lg font-extrabold text-navy-900 tabular-nums">
                {matrix.destPertama}
              </span>
            </div>
            <div className="py-2 flex items-center justify-between gap-2">
              <div>
                <p className="font-semibold text-navy-900">Destinasi Kedua (40–60 thn)</p>
                <p className="text-[11px] text-slate-500 tabular-nums">
                  Lelaki {matrix.lelaki} + Perempuan {matrix.perempuan}
                </p>
              </div>
              <span className="text-lg font-extrabold text-navy-900 tabular-nums">
                {matrix.destKedua}
              </span>
            </div>
            <div className="pt-2 flex items-center justify-between gap-2">
              <div>
                <p className="font-semibold text-navy-900">Destinasi Keseluruhan</p>
                <p className="text-[11px] text-slate-500">Hala tuju sepanjang hayat</p>
              </div>
              <span className="text-xl font-extrabold text-gold-600 tabular-nums">
                {matrix.destKeseluruhan}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-navy-900">
              Ekor Karma (D–M–T)
            </h3>
            <span className="font-mono text-sm font-bold text-rose-700 tabular-nums">
              {matrix.karmicTailCode}
            </span>
          </div>
          {matrix.karmicTailProgram ? (
            <>
              <p className="text-xs font-semibold text-navy-900">
                Program: {matrix.karmicTailProgram.nama}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                {matrix.karmicTailProgram.penerangan}
              </p>
            </>
          ) : (
            <p className="text-xs text-slate-600 leading-relaxed">
              Gabungan unik <span className="font-semibold tabular-nums">{matrix.karmicTailCode}</span>{' '}
              membawa pengajaran berdasarkan Arcana {matrix.D}, {matrix.M}, dan {matrix.T}. Tekan nod D, M, atau T pada rajah untuk semakan lanjut.
            </p>
          )}
          <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="text-[11px] text-slate-500 block">Zon Hubungan (O)</span>
              <span className="font-bold text-navy-900 tabular-nums">
                Arcana {matrix.O} · {getArcanaInfo(matrix.O).nama_melayu}
              </span>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 block">Zon Kewangan (P)</span>
              <span className="font-bold text-navy-900 tabular-nums">
                Arcana {matrix.P} · {getArcanaInfo(matrix.P).nama_melayu}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Kamus Lengkap 22 Arcana */}
      <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden no-print">
        <button
          type="button"
          onClick={() => setShowDict((v) => !v)}
          className="w-full min-h-[52px] px-4 py-3 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
        >
          <span className="flex items-center gap-2 text-sm font-bold text-navy-900">
            <BookOpen className="w-4 h-4 text-gold-600" />
            Kamus Lengkap 22 Arcana (Terjemahan Bahasa Melayu)
          </span>
          {showDict ? (
            <ChevronUp className="w-4 h-4 text-slate-500" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-500" />
          )}
        </button>

        {showDict && (
          <div className="border-t border-slate-100 p-4 space-y-3">
            <input
              type="text"
              value={searchDict}
              onChange={(e) => setSearchDict(e.target.value)}
              placeholder="Cari nombor (1–22) atau kata kunci..."
              className="w-full min-h-[44px] rounded-xl border border-slate-200 px-3 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold-400"
            />
            <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
              {filteredArcana.map((a) => (
                <div
                  key={a.nombor}
                  className="rounded-xl border border-slate-200 p-3 bg-slate-50/60"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="text-sm font-bold text-navy-900 tabular-nums">
                      {a.nombor}. {a.nama_melayu}
                    </h4>
                    <span className="text-[11px] text-slate-500">{a.nama_asal}</span>
                  </div>
                  <p className="text-[11px] text-gold-600 font-medium mt-0.5">
                    {a.kata_kunci}
                  </p>
                  <p className="text-xs text-slate-700 mt-1.5 leading-relaxed">
                    <strong className="text-emerald-800">+</strong> {a.tenaga_positif}
                  </p>
                  <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                    <strong className="text-rose-800">−</strong> {a.tenaga_negatif}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
        </>
      ) : (
        <MatrixAgeTimeline matrix={matrix} day={day} month={month} year={year} />
      )}
    </div>
  );
}
