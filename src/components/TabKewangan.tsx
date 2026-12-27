import { useMemo } from 'react';
import { AlertTriangle, Calendar, TrendingUp, Wallet } from 'lucide-react';
import {
  getKitaranTahunan,
  getStatusWang,
  type PyramidResult,
} from '../utils/metafizik';
import { DOMPET_TIPS } from '../data/metafizikData';

interface TabKewanganProps {
  day: number;
  month: number;
  pyramid: PyramidResult;
  targetYear: number;
  onChangeYear: (year: number) => void;
}

const YEAR_OPTIONS = [2024, 2025, 2026, 2027, 2028, 2029, 2030];

export function TabKewangan({
  day,
  month,
  pyramid,
  targetYear,
  onChangeYear,
}: TabKewanganProps) {
  const statusWang = getStatusWang(pyramid.R);
  const kitaran = useMemo(
    () => getKitaranTahunan(day, month, targetYear),
    [day, month, targetYear],
  );

  return (
    <div className="space-y-4">
      {/* Puncak Kewangan / Pola Jutawan (R) */}
      <section className="rounded-2xl bg-navy-900 text-white p-4 space-y-2.5 shadow-sm print-break-avoid">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-gold-300 font-semibold">
              Puncak Bawah / Pola Jutawan (R)
            </p>
            <h2 className="text-xl font-bold mt-0.5">{statusWang.tajuk}</h2>
            <p className="text-xs text-slate-300 mt-0.5">
              P={pyramid.P} · Q={pyramid.Q} → R={pyramid.R} · {statusWang.status}
            </p>
          </div>
          <div className="w-12 h-12 rounded-full bg-gold-500 text-navy-950 flex items-center justify-center shrink-0">
            <span className="text-2xl font-extrabold tabular-nums">{pyramid.R}</span>
          </div>
        </div>
        <p className="text-xs text-slate-200 leading-relaxed">
          {statusWang.huraian}
        </p>
      </section>

      {/* Amaran Hutang (Asas 1, 4, 7) */}
      {pyramid.hasHutangWarning && (
        <section className="rounded-2xl bg-rose-50 border border-rose-200 p-4 flex items-start gap-3 print-break-avoid">
          <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-rose-900">
              Peringatan Pengurusan Hutang (Asas {pyramid.O})
            </h3>
            <p className="text-xs text-rose-950/90 leading-relaxed">
              Dalam panduan Metafizik Pernomboran, individu Asas 1, 4, dan 7 disarankan sangat berhati-hati dengan komitmen hutang, pinjaman peribadi dan jaminan pihak ketiga. Utamakan tabung kecemasan dan bayaran mengikut kemampuan sebenar.
            </p>
          </div>
        </section>
      )}

      {/* Kekuatan Kewangan pada Sayap */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3 print-break-avoid">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-gold-600" />
          <h3 className="text-sm font-bold text-navy-900">
            Kekuatan Kewangan (Sayap & Puncak)
          </h3>
        </div>
        <p className="text-xs text-slate-500 tabular-nums">
          Sayap Kiri (S,U,V): <strong>{pyramid.S}{pyramid.U}{pyramid.V}</strong> · Sayap Kanan (T,W,X):{' '}
          <strong>{pyramid.T}{pyramid.W}{pyramid.X}</strong> · Bawah (P,Q,R):{' '}
          <strong>{pyramid.P}{pyramid.Q}{pyramid.R}</strong>
        </p>

        {pyramid.kekuatanKewangan.length > 0 ? (
          <div className="space-y-2">
            {pyramid.kekuatanKewangan.map((item) => (
              <div
                key={item.kumpulan}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-navy-900 tabular-nums">
                    {item.ditemui.join(', ')}
                  </span>
                  <span
                    className={`text-[11px] font-bold ${
                      item.jenis === 'kukuh'
                        ? 'text-emerald-700'
                        : item.jenis === 'waspada'
                        ? 'text-rose-700'
                        : 'text-gold-600'
                    }`}
                  >
                    {item.jenis === 'kukuh'
                      ? 'Kukuh'
                      : item.jenis === 'waspada'
                      ? 'Waspada'
                      : 'Sederhana'}
                  </span>
                </div>
                <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                  {item.tafsiran}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-600">
            Tiada kod khas kewangan berulang (666/669/999/333) pada sayap piramid ini. Kejayaan kewangan bergantung pada disiplin simpanan dan fokus kerjaya elemen {pyramid.elemen}.
          </p>
        )}
      </section>

      {/* Kitaran Tahunan */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3 print-break-avoid">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gold-600" />
            <h3 className="text-sm font-bold text-navy-900">
              Kitaran Tahunan Peribadi
            </h3>
          </div>
          <select
            value={targetYear}
            onChange={(e) => onChangeYear(Number(e.target.value))}
            aria-label="Pilih tahun kitaran"
            className="no-print min-h-[38px] rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-bold text-navy-900 tabular-nums"
          >
            {YEAR_OPTIONS.map((yr) => (
              <option key={yr} value={yr}>
                {yr}
              </option>
            ))}
          </select>
        </div>

        <div className="rounded-xl bg-gold-50 border border-gold-200 p-3.5 space-y-2">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-gold-600 font-semibold tabular-nums">
                Tahun {kitaran.tahun} · Kitaran {kitaran.nomborKitaran}
              </p>
              <h4 className="text-lg font-bold text-navy-900 mt-0.5">
                Tema: {kitaran.info.kataKunci}
              </h4>
            </div>
            <span className="text-2xl font-extrabold text-navy-900 tabular-nums">
              {kitaran.nomborKitaran}
            </span>
          </div>
          <p className="text-xs text-slate-700 leading-relaxed">
            {kitaran.info.status}
          </p>
          <p className="text-xs text-navy-900 font-medium">
            Nasihat: {kitaran.info.nasihat}
          </p>
          <p className="text-[11px] text-slate-600 pt-1 border-t border-gold-200/80">
            Aliran wang tahunan (R={kitaran.statusWangR.angka}): {kitaran.statusWangR.tahunan}
          </p>
        </div>
      </section>

      {/* Tip Penjagaan Dompet & Disiplin Simpanan */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2.5 print-break-avoid">
        <div className="flex items-center gap-2">
          <Wallet className="w-4 h-4 text-gold-600" />
          <h3 className="text-sm font-bold text-navy-900">
            Amalan Pengurusan Dompet & Kewangan
          </h3>
        </div>
        <ul className="space-y-1.5 text-xs text-slate-700 list-disc pl-4">
          {DOMPET_TIPS.map((tip, idx) => (
            <li key={idx} className="leading-relaxed">
              {tip}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
