import { Briefcase, Palette, Sparkles, Sun } from 'lucide-react';
import type { PyramidResult } from '../utils/metafizik';
import {
  ASAS_DATA,
  KERJAYA_BY_ELEMEN,
  WARNA_AURA_BY_ELEMEN,
  WARNA_HARIAN,
  WARNA_HEX,
} from '../data/metafizikData';

interface TabKerjayaProps {
  pyramid: PyramidResult;
}

function ColorSwatchList({ title, colors, note }: { title: string; colors: string[]; note: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-xs font-bold text-navy-900">{title}</p>
        <span className="text-[11px] text-slate-500">{note}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {colors.map((c) => {
          const hex = WARNA_HEX[c] ?? '#94a3b8';
          return (
            <div
              key={c}
              className="flex items-center gap-1.5 text-xs font-medium text-slate-700"
            >
              <span
                className="w-3.5 h-3.5 rounded-full border border-slate-300 shrink-0"
                style={{ backgroundColor: hex }}
              />
              <span>{c}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function TabKerjaya({ pyramid }: TabKerjayaProps) {
  const asas = ASAS_DATA[pyramid.O] ?? ASAS_DATA[1];
  const kerjayaChoices = KERJAYA_BY_ELEMEN[pyramid.elemen] ?? KERJAYA_BY_ELEMEN['Tanah'];
  const aura = WARNA_AURA_BY_ELEMEN[pyramid.elemen] ?? WARNA_AURA_BY_ELEMEN['Tanah'];

  return (
    <div className="space-y-4">
      {/* Kitaran Sokongan Kerjaya & Perniagaan */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3 shadow-xs print-break-avoid">
        <div className="flex items-center gap-2">
          <Briefcase className="w-4 h-4 text-gold-600" />
          <h2 className="text-sm font-bold text-navy-900">
            Kitaran Sokongan Kerjaya & Perniagaan ({pyramid.elemen})
          </h2>
        </div>
        <p className="text-xs text-slate-500">
          Susunan tiga pilihan bidang paling serasi mengikut elemen Asas {pyramid.O}.
        </p>

        <div className="space-y-3">
          {kerjayaChoices.map((choice, idx) => (
            <div
              key={choice.turutan}
              className={`rounded-xl border p-3.5 space-y-2 ${
                idx === 0
                  ? 'border-gold-300 bg-gold-50/70'
                  : 'border-slate-200 bg-slate-50/60'
              }`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gold-600">
                  {choice.turutan}
                </h3>
                <span className="text-xs font-bold text-navy-900">
                  Elemen {choice.elemen}
                </span>
              </div>
              <div className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
                <p>
                  <strong className="text-navy-900">Pekerjaan:</strong>{' '}
                  {choice.pekerjaan.join(', ')}
                </p>
                <p>
                  <strong className="text-navy-900">Perniagaan:</strong>{' '}
                  {choice.perniagaan.join(', ')}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hobi & Idea Pendapatan Sampingan */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2.5 print-break-avoid">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-gold-600" />
          <h3 className="text-sm font-bold text-navy-900">
            Hobi & Idea Pendapatan Sampingan (Asas {asas.nombor})
          </h3>
        </div>
        <p className="text-xs text-slate-700 leading-relaxed">{asas.hobi}</p>
        <ul className="space-y-1 text-xs text-slate-700 list-disc pl-4">
          {asas.ideaSampingan.map((idea, idx) => (
            <li key={idx}>{idea}</li>
          ))}
        </ul>
      </section>

      {/* Warna Aura Peribadi */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3 print-break-avoid">
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-gold-600" />
          <h3 className="text-sm font-bold text-navy-900">
            Warna Aura ({aura.label})
          </h3>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2">
          <ColorSwatchList title="Warna Wow" colors={aura.wow} note="Tarikan utama" />
          <ColorSwatchList title="Warna Energi" colors={aura.energi} note="Penyokong tenaga" />
          <ColorSwatchList title="Warna Stabil" colors={aura.stabil} note="Keseimbangan" />
          <ColorSwatchList title="Kurang Disaran" colors={aura.lemah} note="Guna secara sederhana" />
        </div>
      </section>

      {/* Panduan Warna Harian (Isnin–Ahad) */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3 print-break-avoid">
        <div className="flex items-center gap-2">
          <Sun className="w-4 h-4 text-gold-600" />
          <h3 className="text-sm font-bold text-navy-900">
            Panduan Warna Harian (Isnin – Ahad)
          </h3>
        </div>
        <div className="divide-y divide-slate-100">
          {WARNA_HARIAN.map((item) => (
            <div key={item.hari} className="py-2.5 flex items-start gap-3 text-xs">
              <div className="flex items-center gap-1 pt-0.5 shrink-0 w-10">
                {item.swatch.map((hex) => (
                  <span
                    key={hex}
                    className="w-4 h-4 rounded-full border border-slate-300"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
              <div className="min-w-0">
                <p className="font-bold text-navy-900">
                  {item.hari} · {item.warna}{' '}
                  <span className="font-normal text-gold-600">({item.tema})</span>
                </p>
                <p className="text-slate-600 mt-0.5 leading-relaxed">{item.psikologi}</p>
                <p className="text-slate-500 mt-0.5">{item.panduan}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
