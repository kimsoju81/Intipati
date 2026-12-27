import { useMemo, useState } from 'react';
import { Car, Grid2x2, Home, Smartphone } from 'lucide-react';
import {
  analyzeKereta,
  analyzeRumah,
  analyzeTelefon,
  type BirthDateParts,
  type PyramidResult,
} from '../utils/metafizik';
import { ASAS_DATA, TELEFON_HUJUNG_BAIK } from '../data/metafizikData';
import { PyramidDiagram } from './PyramidDiagram';
import { TabAnalisis } from './TabAnalisis';
import { TabKewangan } from './TabKewangan';
import { TabKerjaya } from './TabKerjaya';

type MetafizikSubTab =
  | 'piramid'
  | 'analisis'
  | 'kewangan'
  | 'kerjaya'
  | 'rumah'
  | 'kereta'
  | 'telefon';

interface MetafizikModuleProps {
  birthParts: BirthDateParts;
  pyramid: PyramidResult;
  targetYear: number;
  onChangeDob: (iso: string) => void;
  onChangeYear: (year: number) => void;
}

const SUB_TABS: Array<{ id: MetafizikSubTab; label: string }> = [
  { id: 'piramid', label: 'Piramid' },
  { id: 'analisis', label: 'Analisis' },
  { id: 'kewangan', label: 'Kewangan' },
  { id: 'kerjaya', label: 'Kerjaya' },
  { id: 'rumah', label: 'Rumah' },
  { id: 'kereta', label: 'Kereta' },
  { id: 'telefon', label: 'Telefon' },
];

export function MetafizikModule({
  birthParts,
  pyramid,
  targetYear,
  onChangeDob,
  onChangeYear,
}: MetafizikModuleProps) {
  const [subTab, setSubTab] = useState<MetafizikSubTab>('piramid');
  const [rumahInput, setRumahInput] = useState('27');
  const [keretaInput, setKeretaInput] = useState('WXY 6969');
  const [telefonInput, setTelefonInput] = useState('012-3457699');

  const asasInfo = ASAS_DATA[pyramid.O] ?? ASAS_DATA[1];
  const rumahResult = useMemo(() => analyzeRumah(rumahInput), [rumahInput]);
  const keretaResult = useMemo(() => analyzeKereta(keretaInput), [keretaInput]);
  const telefonResult = useMemo(() => analyzeTelefon(telefonInput), [telefonInput]);

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Pengepala Modul */}
      <div className="glass-card rounded-3xl p-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-peach-600 dark:text-peach-300">
            Modul Lengkap
          </p>
          <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Metafizik Pernomboran
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Piramid, Pola, Kewangan, Kerjaya, Rumah, Kereta &amp; Telefon
          </p>
        </div>
        <span className="w-11 h-11 rounded-2xl bg-peach-100 dark:bg-orange-950/70 text-peach-600 dark:text-orange-300 flex items-center justify-center shrink-0">
          <Grid2x2 className="w-5 h-5" />
        </span>
      </div>

      {/* Sub-Tab Rail */}
      <div className="no-print flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {SUB_TABS.map((tab) => {
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`shrink-0 min-h-[40px] px-3.5 rounded-full text-xs font-bold border transition-all whitespace-nowrap ${
                active
                  ? 'bg-slate-900 text-white border-slate-900 dark:bg-lavender-500 dark:border-lavender-500'
                  : 'bg-white/80 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-lavender-300'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {subTab === 'piramid' && (
        <div className="space-y-4">
          <section className="glass-card rounded-3xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                  Rajah Piramid Tarikh Lahir
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {birthParts.formatted} · Asas {pyramid.O} ({pyramid.elemen})
                </p>
              </div>
              <input
                type="date"
                aria-label="Tukar tarikh lahir untuk piramid"
                value={birthParts.iso}
                onChange={(e) => e.target.value && onChangeDob(e.target.value)}
                className="min-h-[42px] rounded-2xl bg-cream dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-3 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-lavender-400 dark:[color-scheme:dark]"
              />
            </div>

            <div className="rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70 p-2 sm:p-3 overflow-x-auto">
              <PyramidDiagram pyramid={pyramid} />
            </div>

            <div className="rounded-2xl bg-cream dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70 p-4 text-xs space-y-1.5">
              <p className="font-bold text-slate-900 dark:text-white">
                Asas {pyramid.O} · {asasInfo.lambang}
              </p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {asasInfo.huraian}
              </p>
            </div>
          </section>
        </div>
      )}

      {subTab === 'analisis' && <TabAnalisis pyramid={pyramid} />}

      {subTab === 'kewangan' && (
        <TabKewangan
          day={birthParts.day}
          month={birthParts.month}
          pyramid={pyramid}
          targetYear={targetYear}
          onChangeYear={onChangeYear}
        />
      )}

      {subTab === 'kerjaya' && <TabKerjaya pyramid={pyramid} />}

      {subTab === 'rumah' && (
        <section className="glass-card rounded-3xl p-5 space-y-3.5">
          <div className="flex items-center gap-2">
            <Home className="w-4 h-4 text-lavender-500" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Kalkulator Nombor Rumah
            </h2>
          </div>
          <input
            type="text"
            value={rumahInput}
            onChange={(e) => setRumahInput(e.target.value)}
            placeholder="Contoh: 27 atau A-12-05"
            className="w-full min-h-[46px] rounded-2xl bg-cream dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-lavender-400"
          />
          {rumahResult && (
            <div className="space-y-3">
              <div className="rounded-2xl bg-slate-900 dark:bg-slate-800 text-white p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-lavender-300 font-semibold">
                    Rumah Asas {rumahResult.asas} · Elemen {rumahResult.elemen}
                  </p>
                  <h3 className="text-lg font-bold mt-0.5">
                    {rumahResult.entry.ringkas}
                  </h3>
                  <p className="text-xs text-slate-300 tabular-nums mt-0.5">
                    Digit: {rumahResult.digits.split('').join(' + ')} = {rumahResult.sum} → {rumahResult.asas}
                  </p>
                </div>
                <span className="text-3xl font-extrabold text-lavender-300 tabular-nums shrink-0">
                  {rumahResult.asas}
                </span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {rumahResult.entry.huraian}
              </p>
              <div className="rounded-2xl bg-cream dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70 p-3 text-xs text-slate-700 dark:text-slate-300">
                <strong>Cadangan Tampalan ke Asas 7:</strong>{' '}
                {rumahResult.isIdeal
                  ? 'Rumah sudah berada pada Asas 7 (paling harmoni).'
                  : `Tambah angka tampalan ${rumahResult.tampalan} untuk mengimbangkan aura rumah ke Asas 7.`}
              </div>
            </div>
          )}
        </section>
      )}

      {subTab === 'kereta' && (
        <section className="glass-card rounded-3xl p-5 space-y-3.5">
          <div className="flex items-center gap-2">
            <Car className="w-4 h-4 text-lavender-500" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Kalkulator Nombor Plat Kenderaan
            </h2>
          </div>
          <input
            type="text"
            value={keretaInput}
            onChange={(e) => setKeretaInput(e.target.value.toUpperCase())}
            placeholder="Contoh: WXY 6969"
            className="w-full min-h-[46px] rounded-2xl bg-cream dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-3.5 text-sm font-mono uppercase text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-lavender-400"
          />
          {keretaResult && (
            <div className="space-y-3">
              <div className="rounded-2xl bg-slate-900 dark:bg-slate-800 text-white p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-lavender-300 font-semibold">
                    Plat Asas {keretaResult.asas} · Elemen {keretaResult.profile.elemen}
                  </p>
                  <h3 className="text-lg font-bold mt-0.5">
                    {keretaResult.profile.lambang}
                  </h3>
                  <p className="text-xs text-slate-300 tabular-nums mt-0.5">
                    Jumlah nilai huruf &amp; digit: {keretaResult.sum} → {keretaResult.asas}
                  </p>
                </div>
                <span className="text-3xl font-extrabold text-lavender-300 tabular-nums shrink-0">
                  {keretaResult.asas}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {keretaResult.breakdown.map((b, i) => (
                  <span
                    key={`${b.char}-${i}`}
                    className="px-2 py-1 rounded-xl bg-cream dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-xs font-mono tabular-nums text-slate-800 dark:text-slate-200"
                  >
                    {b.char}={b.value}
                  </span>
                ))}
              </div>
              <div className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                <p><strong>Karakter Kenderaan:</strong> {keretaResult.profile.kereta.huraian}</p>
                <p><strong>Aspek Penjagaan:</strong> {keretaResult.profile.kereta.masalah}</p>
                <p><strong>Warna Sesuai:</strong> {keretaResult.profile.kereta.warnaSesuai.join(', ')}</p>
              </div>
              {(keretaResult.dielakkanMatches.length > 0 ||
                keretaResult.hujungTunggalDielakkan) && (
                <div className="rounded-2xl bg-rose-50 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-800/50 p-3 text-xs text-rose-900 dark:text-rose-200">
                  <strong>Nota Hujung Plat:</strong>{' '}
                  {keretaResult.dielakkanMatches.length > 0 && (
                    <span>Mengandungi pola hujung yang kerap dielakkan ({keretaResult.dielakkanMatches.join(', ')}). </span>
                  )}
                  {keretaResult.hujungTunggalDielakkan && (
                    <span>Digit terakhir ({keretaResult.lastDigit}) termasuk dalam siri 1–5 yang disarankan dipertimbangkan semula.</span>
                  )}
                </div>
              )}
              <div className="rounded-2xl bg-lavender-50 dark:bg-violet-950/35 border border-lavender-200/70 dark:border-violet-800/50 p-3 text-xs text-slate-700 dark:text-slate-200">
                <strong>Tampalan ke Asas 8:</strong>{' '}
                {keretaResult.asas === 8
                  ? 'Plat sudah berada pada Asas 8 (tenaga urusan & kestabilan).'
                  : `Tambah angka tampalan ${keretaResult.tampalanKe8} untuk menyelaraskan ke Asas 8.`}
              </div>
            </div>
          )}
        </section>
      )}

      {subTab === 'telefon' && (
        <section className="glass-card rounded-3xl p-5 space-y-3.5">
          <div className="flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-lavender-500" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Kalkulator Nombor Telefon
            </h2>
          </div>
          <input
            type="tel"
            value={telefonInput}
            onChange={(e) => setTelefonInput(e.target.value)}
            placeholder="Contoh: 012-3457699"
            className="w-full min-h-[46px] rounded-2xl bg-cream dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-3.5 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-lavender-400"
          />
          {telefonResult && (
            <div className="space-y-3">
              <div className="rounded-2xl bg-slate-900 dark:bg-slate-800 text-white p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-lavender-300 font-semibold">
                    Telefon Asas {telefonResult.asas} · 4 Digit Akhir: {telefonResult.last4}
                  </p>
                  <h3 className="text-lg font-bold mt-0.5">
                    {telefonResult.isBaik
                      ? 'Kombinasi Hujung Sangat Baik'
                      : telefonResult.hasRichEnding
                      ? 'Aura Kewangan Positif (6/9)'
                      : `Elemen ${telefonResult.elemen}`}
                  </h3>
                  <p className="text-xs text-slate-300 tabular-nums mt-0.5">
                    Jumlah digit: {telefonResult.totalSum} → Asas {telefonResult.asas} · Asas hujung: {telefonResult.last4Asas}
                  </p>
                </div>
                <span className="text-3xl font-extrabold text-lavender-300 tabular-nums shrink-0">
                  {telefonResult.asas}
                </span>
              </div>
              <div className="rounded-2xl bg-cream dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70 p-3 text-xs text-slate-700 dark:text-slate-300 space-y-1">
                <p><strong>Cadangan Sarung Telefon:</strong> {telefonResult.asasProfile.coverTelefon}</p>
                <p>
                  <strong>Contoh Hujung Disaran:</strong>{' '}
                  <span className="font-mono tabular-nums">{TELEFON_HUJUNG_BAIK.join(', ')}</span>
                </p>
              </div>
              {telefonResult.polaHujungPairs.length > 0 && (
                <div className="divide-y divide-slate-200/70 dark:divide-slate-700/70 border border-slate-200/70 dark:border-slate-700/70 rounded-2xl px-3.5 bg-white/60 dark:bg-slate-900/40">
                  {telefonResult.polaHujungPairs.map((pair, idx) => (
                    <div key={`${pair.kod}-${idx}`} className="py-2.5 text-xs">
                      <span className="font-mono font-bold text-slate-900 dark:text-white tabular-nums">
                        Hujung {pair.kod}:
                      </span>{' '}
                      <span className="text-slate-600 dark:text-slate-400">{pair.huraian}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
