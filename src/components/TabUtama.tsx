import { ArrowRight, BookmarkCheck, History, Sparkles, Trash2 } from 'lucide-react';
import type { PyramidResult } from '../utils/metafizik';
import { ASAS_DATA } from '../data/metafizikData';
import { PyramidDiagram } from './PyramidDiagram';

export interface SavedProfile {
  id: string;
  name: string;
  dob: string; // YYYY-MM-DD
  asas: number;
  elemen: string;
  savedAt: string;
}

interface TabUtamaProps {
  profileName: string;
  birthIso: string;
  pyramid: PyramidResult;
  history: SavedProfile[];
  onChangeName: (name: string) => void;
  onChangeDob: (iso: string) => void;
  onSaveProfile: () => void;
  onSelectProfile: (profile: SavedProfile) => void;
  onDeleteProfile: (id: string) => void;
  onOpenTool: (tool: 'matrix' | 'pati' | 'primbon') => void;
  onGoAnalisis: () => void;
}

export function TabUtama({
  profileName,
  birthIso,
  pyramid,
  history,
  onChangeName,
  onChangeDob,
  onSaveProfile,
  onSelectProfile,
  onDeleteProfile,
  onOpenTool,
  onGoAnalisis,
}: TabUtamaProps) {
  const asasInfo = ASAS_DATA[pyramid.O] ?? ASAS_DATA[1];

  return (
    <div className="space-y-4">
      {/* Kad Input Tarikh Lahir */}
      <section className="rounded-2xl bg-navy-900 text-white p-4 space-y-3.5 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-gold-300 font-semibold">
              Kiraan Asas & Piramid
            </p>
            <h2 className="text-xl font-bold tracking-tight mt-0.5 font-display text-[26px] leading-tight">
              Metafizik Pernomboran
            </h2>
          </div>
          <div className="text-right shrink-0">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
              Asas / Akar
            </span>
            <span className="text-4xl font-extrabold text-gold-300 tabular-nums leading-none">
              {pyramid.O}
            </span>
          </div>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="input-nama"
              className="text-[11px] font-semibold text-slate-300 block mb-1"
            >
              Nama Profil (Pilihan)
            </label>
            <input
              id="input-nama"
              type="text"
              value={profileName}
              onChange={(e) => onChangeName(e.target.value)}
              placeholder="Contoh: Aminah / Profil Saya"
              className="w-full min-h-[44px] rounded-xl bg-navy-800 border border-navy-700 px-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold-400"
            />
          </div>
          <div>
            <label
              htmlFor="input-dob"
              className="text-[11px] font-semibold text-slate-300 block mb-1"
            >
              Tarikh Lahir
            </label>
            <input
              id="input-dob"
              type="date"
              value={birthIso}
              onChange={(e) => {
                if (e.target.value) onChangeDob(e.target.value);
              }}
              className="w-full min-h-[44px] rounded-xl bg-navy-800 border border-navy-700 px-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-gold-400 [color-scheme:dark]"
            />
          </div>
        </div>

        {/* Sampel Pantas & Simpan */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 no-print">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
            <span>Contoh:</span>
            <button
              type="button"
              onClick={() => onChangeDob('1987-06-26')}
              className="px-2 py-1 rounded-md bg-navy-800 border border-navy-700 hover:border-gold-400 text-slate-200 tabular-nums"
            >
              26/06/1987
            </button>
            <button
              type="button"
              onClick={() => onChangeDob('1997-12-29')}
              className="px-2 py-1 rounded-md bg-navy-800 border border-navy-700 hover:border-gold-400 text-slate-200 tabular-nums"
            >
              29/12/1997
            </button>
          </div>

          <button
            type="button"
            onClick={onSaveProfile}
            className="min-h-[38px] px-3 rounded-lg bg-gold-500 text-navy-950 text-xs font-bold flex items-center gap-1.5 hover:bg-gold-400 whitespace-nowrap"
          >
            <BookmarkCheck className="w-3.5 h-3.5" />
            Simpan Profil
          </button>
        </div>
      </section>

      {/* Ringkasan Pantas Asas */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs print-break-avoid">
        <div className="grid grid-cols-3 divide-x divide-slate-100 text-center">
          <div className="px-1">
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold block">
              Elemen
            </span>
            <span className="text-sm font-bold text-navy-900 mt-0.5 block">
              {pyramid.elemen}
            </span>
          </div>
          <div className="px-1">
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold block">
              Sayap S / T
            </span>
            <span className="text-sm font-bold text-navy-900 mt-0.5 block tabular-nums">
              {pyramid.S} / {pyramid.T}
              {pyramid.isCermin ? ' (Cermin)' : ''}
            </span>
          </div>
          <div className="px-1">
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold block">
              Wang (R)
            </span>
            <span className="text-sm font-bold text-gold-600 mt-0.5 block tabular-nums">
              {pyramid.R}
            </span>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-bold text-navy-900">
              {asasInfo.lambang}
            </p>
            <p className="text-xs text-slate-500 truncate mt-0.5">
              {asasInfo.kataKunci}
            </p>
          </div>
          <button
            type="button"
            onClick={onGoAnalisis}
            className="no-print shrink-0 min-h-[38px] px-3 rounded-lg border border-slate-200 text-xs font-semibold text-navy-900 flex items-center gap-1 hover:bg-slate-50"
          >
            Huraian
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Rajah Piramid Visual */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs print-break-avoid">
        <div className="flex items-baseline justify-between mb-2">
          <h3 className="text-sm font-bold text-navy-900">
            Rajah Piramid Tarikh Lahir
          </h3>
          <span className="text-xs text-slate-500 tabular-nums">
            {pyramid.formatted}
          </span>
        </div>
        <PyramidDiagram pyramid={pyramid} onSelectNumber={() => onGoAnalisis()} />
      </section>

      {/* Pintasan Modul Utama Lain */}
      <section className="no-print rounded-2xl bg-white border border-slate-200 p-4 space-y-2.5">
        <h3 className="text-sm font-bold text-navy-900 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-gold-600" />
          Teroka Modul Lanjutan
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => onOpenTool('matrix')}
            className="text-left rounded-xl border border-slate-200 bg-navy-900 text-white p-3 hover:bg-navy-800 transition-colors"
          >
            <p className="text-xs font-bold text-gold-300">Matrix Destiny</p>
            <p className="text-[11px] text-slate-300 mt-0.5">
              Oktagram SVG & 22 Arcana
            </p>
          </button>
          <button
            type="button"
            onClick={() => onOpenTool('pati')}
            className="text-left rounded-xl border border-slate-200 bg-slate-50 p-3 hover:border-gold-400 transition-colors"
          >
            <p className="text-xs font-bold text-navy-900">Kitab Pati Rahsia</p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Abjad, Buruj, Ketika & Wafak
            </p>
          </button>
          <button
            type="button"
            onClick={() => onOpenTool('primbon')}
            className="text-left rounded-xl border border-slate-200 bg-slate-50 p-3 hover:border-gold-400 transition-colors"
          >
            <p className="text-xs font-bold text-navy-900">Primbon Nusantara</p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Weton, Neptu, Jodoh & Hari Baik
            </p>
          </button>
        </div>
      </section>

      {/* Sejarah & Profil Disimpan */}
      {history.length > 0 && (
        <section className="no-print rounded-2xl bg-white border border-slate-200 p-4 space-y-2.5">
          <h3 className="text-sm font-bold text-navy-900 flex items-center gap-1.5">
            <History className="w-4 h-4 text-slate-500" />
            Profil & Sejarah Carian Terakhir
          </h3>
          <div className="divide-y divide-slate-100">
            {history.map((item) => (
              <div
                key={item.id}
                className="py-2 flex items-center justify-between gap-2"
              >
                <button
                  type="button"
                  onClick={() => onSelectProfile(item)}
                  className="text-left min-w-0 flex-1 py-1 hover:text-gold-600 transition-colors"
                >
                  <p className="text-xs font-bold text-navy-900 truncate">
                    {item.name || 'Profil Tanpa Nama'}
                  </p>
                  <p className="text-[11px] text-slate-500 tabular-nums">
                    {item.dob.split('-').reverse().join('/')} · Asas {item.asas} · {item.elemen}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteProfile(item.id)}
                  aria-label={`Padam profil ${item.name}`}
                  className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
