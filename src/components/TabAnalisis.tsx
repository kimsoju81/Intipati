import { useState } from 'react';
import { BookOpen, Layers, ShieldAlert, Sparkles } from 'lucide-react';
import type { PyramidResult } from '../utils/metafizik';
import {
  ASAS_DATA,
  BAYANG_DATA,
  POLA_2_DATA,
  TENAGA_TERPENDAM_DATA,
} from '../data/metafizikData';

interface TabAnalisisProps {
  pyramid: PyramidResult;
}

export function TabAnalisis({ pyramid }: TabAnalisisProps) {
  const [p1, setP1] = useState(1);
  const [p2, setP2] = useState(2);

  const asas = ASAS_DATA[pyramid.O] ?? ASAS_DATA[1];
  const bayang = BAYANG_DATA[pyramid.O] ?? BAYANG_DATA[1];
  const lookupKey = `${p1}-${p2}`;

  return (
    <div className="space-y-4">
      {/* Huraian Nombor Asas / Akar */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3 shadow-xs print-break-avoid">
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-gold-600 font-semibold">
              Nombor Asas / Akar
            </p>
            <h2 className="text-xl font-bold text-navy-900 mt-0.5">
              Asas {asas.nombor} · {asas.lambang}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Elemen: <strong className="text-navy-900">{asas.elemen}</strong> · {asas.kataKunci}
            </p>
          </div>
          <div className="w-12 h-12 rounded-full bg-navy-900 text-gold-300 flex items-center justify-center shrink-0">
            <span className="text-2xl font-extrabold tabular-nums">{asas.nombor}</span>
          </div>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">
          <strong className="text-navy-900">Ibrah & Simbol:</strong> {asas.rahsiaQuran}
        </p>

        <p className="text-sm text-slate-700 leading-relaxed">{asas.huraian}</p>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-emerald-50/70 border border-emerald-200/80 p-3">
            <h3 className="text-xs font-bold text-emerald-900 uppercase tracking-wide">
              Sifat Pro (Kekuatan)
            </h3>
            <p className="text-xs text-emerald-950/90 leading-relaxed mt-1">
              {asas.pro}
            </p>
          </div>
          <div className="rounded-xl bg-rose-50/70 border border-rose-200/80 p-3">
            <h3 className="text-xs font-bold text-rose-900 uppercase tracking-wide">
              Sifat Kontra (Waspada)
            </h3>
            <p className="text-xs text-rose-950/90 leading-relaxed mt-1">
              {asas.kontra}
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-500">
          Contoh personaliti sepadan: <strong className="text-slate-700">{asas.selebriti}</strong>
        </p>
      </section>

      {/* Nombor Bayang, Cermin & Petak Popular */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3 print-break-avoid">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-gold-600" />
          <h3 className="text-sm font-bold text-navy-900">
            Nombor Bayang, Cermin & Angka Popular
          </h3>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-3">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
              Nombor Bayang
            </p>
            <p className="text-lg font-extrabold text-navy-900 mt-0.5 tabular-nums">
              {bayang.asas} → {bayang.bayang}
            </p>
            <p className="text-xs text-slate-600 mt-1">{bayang.keterangan}</p>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
              Status Cermin (S vs T)
            </p>
            <p className="text-lg font-extrabold text-navy-900 mt-0.5 tabular-nums">
              {pyramid.S} &amp; {pyramid.T}
            </p>
            <p className="text-xs text-slate-600 mt-1">
              {pyramid.isCermin
                ? 'Cermin aktif — tarikan seimbang dan mudah difahami orang sekeliling.'
                : 'Bukan cermin — kekuatan sayap kiri dan kanan saling melengkapi.'}
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
              Petak Popular (&gt; 3 kali)
            </p>
            {pyramid.popularDigits.length > 0 ? (
              <p className="text-sm font-bold text-navy-900 mt-1 tabular-nums">
                {pyramid.popularDigits
                  .map((d) => `Angka ${d.angka} (${d.bilangan}×)`)
                  .join(', ')}
              </p>
            ) : (
              <p className="text-xs text-slate-600 mt-1">
                Tiada digit tunggal yang muncul melebihi 3 kali dalam piramid.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Pola 3 Angka Berangkai Ditemui */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3 print-break-avoid">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-gold-600" />
            <h3 className="text-sm font-bold text-navy-900">
              Pola Kombinasi 3 Angka ({pyramid.pola3Matches.length} Ditemui)
            </h3>
          </div>
        </div>

        {pyramid.pola3Matches.length === 0 ? (
          <p className="text-xs text-slate-500">
            Tiada pola 3 angka utama tersenarai yang ditemui pada kombinasi tarikh lahir ini. Semak Pola 2 Angka di bawah.
          </p>
        ) : (
          <div className="space-y-2.5">
            {pyramid.pola3Matches.map((match) => (
              <div
                key={match.kumpulan}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1.5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="text-sm font-bold text-navy-900">
                    {match.tajuk}
                  </h4>
                  <span
                    className={`font-mono text-xs font-bold tabular-nums shrink-0 ${
                      match.kategori === 'positif'
                        ? 'text-emerald-700'
                        : match.kategori === 'waspada'
                        ? 'text-rose-700'
                        : 'text-gold-600'
                    }`}
                  >
                    {match.ditemui.join(', ')}
                  </span>
                </div>
                <ul className="space-y-1 text-xs text-slate-700 list-disc pl-4">
                  {match.huraian.map((line, i) => (
                    <li key={i} className="leading-relaxed">
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Pola 2 Angka Ditemui + Kamus Semakan Pantas 1-1 hingga 9-9 */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3 print-break-avoid">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-gold-600" />
          <h3 className="text-sm font-bold text-navy-900">
            Pola 2 Angka Dalam Piramid & Kamus Pantas
          </h3>
        </div>

        <div className="divide-y divide-slate-100">
          {pyramid.pola2Matches.slice(0, 8).map((item) => (
            <div key={item.kod} className="py-2 text-xs">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono font-bold text-navy-900 tabular-nums">
                  Pola {item.kod}
                </span>
                <span className="text-[11px] text-slate-500">{item.lokasi}</span>
              </div>
              <p className="text-slate-600 mt-0.5 leading-relaxed">{item.huraian}</p>
            </div>
          ))}
        </div>

        {/* Semakan Kamus Pantas 1-1 hingga 9-9 */}
        <div className="border-t border-slate-200 pt-3 space-y-2.5 no-print">
          <p className="text-xs font-bold text-navy-900">
            Semakan Pantas Kamus Pola 2 Angka (1-1 hingga 9-9)
          </p>
          <div className="flex items-center gap-2">
            <select
              value={p1}
              onChange={(e) => setP1(Number(e.target.value))}
              aria-label="Digit pertama"
              className="min-h-[44px] flex-1 rounded-xl border border-slate-200 bg-white px-3 text-sm font-bold text-navy-900 tabular-nums"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
            <span className="font-bold text-slate-400">–</span>
            <select
              value={p2}
              onChange={(e) => setP2(Number(e.target.value))}
              aria-label="Digit kedua"
              className="min-h-[44px] flex-1 rounded-xl border border-slate-200 bg-white px-3 text-sm font-bold text-navy-900 tabular-nums"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
          <div className="rounded-xl bg-gold-50 border border-gold-200 p-3 text-xs text-slate-700 leading-relaxed">
            <strong className="text-navy-900 tabular-nums">Pola {lookupKey}:</strong>{' '}
            {POLA_2_DATA[lookupKey]}
          </div>
        </div>
      </section>

      {/* Tenaga Terpendam (Digit Hilang 1–9) */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3 print-break-avoid">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-600" />
          <h3 className="text-sm font-bold text-navy-900">
            Tenaga Terpendam (Angka Tiada Dalam Piramid Utama)
          </h3>
        </div>
        {pyramid.tenagaTerpendam.length === 0 ? (
          <p className="text-xs text-slate-600">
            Semua angka 1–9 wujud dalam piramid utama anda — keseimbangan tenaga asas yang menyeluruh.
          </p>
        ) : (
          <div className="space-y-2.5">
            {pyramid.tenagaTerpendam.map((num) => {
              const info = TENAGA_TERPENDAM_DATA[num];
              if (!info) return null;
              return (
                <div
                  key={num}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1.5"
                >
                  <p className="text-xs font-bold text-navy-900 tabular-nums">
                    Angka Terpendam {num}
                  </p>
                  <ul className="list-disc pl-4 text-xs text-slate-600 space-y-0.5">
                    {info.kelemahan.map((k, idx) => (
                      <li key={idx}>{k}</li>
                    ))}
                  </ul>
                  <p className="text-xs text-navy-900 pt-1">
                    <strong>Cadangan pembaikan:</strong> {info.pembaikan}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
