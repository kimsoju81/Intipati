import { useMemo, useState } from 'react';
import { Car, Home, Smartphone } from 'lucide-react';
import {
  analyzeKereta,
  analyzeRumah,
  analyzeTelefon,
} from '../utils/metafizik';
import { TELEFON_HUJUNG_BAIK } from '../data/metafizikData';
import { MatrixDestinySection } from './MatrixDestinySection';
import { PatiRahsiaSection } from './PatiRahsiaSection';
import { PrimbonSection } from './PrimbonSection';

export type AlatSubTab =
  | 'matrix'
  | 'rumah'
  | 'kereta'
  | 'telefon'
  | 'pati'
  | 'primbon';

interface TabAlatProps {
  activeSubTab: AlatSubTab;
  onChangeSubTab: (tab: AlatSubTab) => void;
  day: number;
  month: number;
  year: number;
  birthIso: string;
  profileName: string;
  onToast?: (msg: string) => void;
}

const SUB_TABS: Array<{ id: AlatSubTab; label: string }> = [
  { id: 'matrix', label: 'Matrix Destiny' },
  { id: 'rumah', label: 'Rumah' },
  { id: 'kereta', label: 'Kereta' },
  { id: 'telefon', label: 'Telefon' },
  { id: 'pati', label: 'Pati Rahsia' },
  { id: 'primbon', label: 'Primbon' },
];

export function TabAlat({
  activeSubTab,
  onChangeSubTab,
  day,
  month,
  year,
  birthIso,
  profileName,
  onToast,
}: TabAlatProps) {
  const [rumahInput, setRumahInput] = useState('27');
  const [keretaInput, setKeretaInput] = useState('WXY 6969');
  const [telefonInput, setTelefonInput] = useState('012-3457699');

  const rumahResult = useMemo(() => analyzeRumah(rumahInput), [rumahInput]);
  const keretaResult = useMemo(() => analyzeKereta(keretaInput), [keretaInput]);
  const telefonResult = useMemo(
    () => analyzeTelefon(telefonInput),
    [telefonInput],
  );

  return (
    <div className="space-y-4">
      {/* Bar Sub-Tab Horizontal */}
      <div className="no-print flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {SUB_TABS.map((tab) => {
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeSubTab(tab.id)}
              className={`shrink-0 min-h-[42px] px-3.5 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-navy-900 text-gold-300 border-navy-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Matrix Destiny */}
      {activeSubTab === 'matrix' && (
        <MatrixDestinySection
          day={day}
          month={month}
          year={year}
          onToast={onToast}
        />
      )}

      {/* Kalkulator Rumah */}
      {activeSubTab === 'rumah' && (
        <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3.5 shadow-xs print-break-avoid">
          <div className="flex items-center gap-2">
            <Home className="w-4 h-4 text-gold-600" />
            <h2 className="text-base font-bold text-navy-900">
              Kalkulator Nombor Rumah
            </h2>
          </div>
          <div>
            <label className="text-xs font-semibold text-navy-900 block mb-1">
              Masukkan Nombor Rumah / Unit
            </label>
            <input
              type="text"
              value={rumahInput}
              onChange={(e) => setRumahInput(e.target.value)}
              placeholder="Contoh: 27 atau A-12-05"
              className="w-full min-h-[44px] rounded-xl border border-slate-200 px-3 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-400"
            />
          </div>

          {rumahResult && (
            <div className="space-y-3">
              <div className="rounded-xl bg-navy-900 text-white p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-gold-300 font-semibold">
                    Rumah Asas {rumahResult.asas} · Elemen {rumahResult.elemen}
                  </p>
                  <h3 className="text-lg font-bold mt-0.5">
                    {rumahResult.entry.ringkas}
                  </h3>
                  <p className="text-xs text-slate-300 tabular-nums mt-0.5">
                    Digit: {rumahResult.digits.split('').join(' + ')} = {rumahResult.sum} → {rumahResult.asas}
                  </p>
                </div>
                <span className="text-3xl font-extrabold text-gold-300 tabular-nums shrink-0">
                  {rumahResult.asas}
                </span>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed">
                {rumahResult.entry.huraian}
              </p>

              <div
                className={`rounded-xl border p-3 text-xs leading-relaxed ${
                  rumahResult.isIdeal
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : rumahResult.needsTampal
                    ? 'bg-amber-50 border-amber-200 text-amber-950'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <strong>Cadangan Tampalan ke Asas 7:</strong>{' '}
                {rumahResult.isIdeal
                  ? 'Rumah sudah berada pada Asas 7 (paling harmoni).'
                  : `Tambah angka tampalan ${rumahResult.tampalan} untuk mengimbangkan aura rumah ke Asas 7.`}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Kalkulator Plat Kereta */}
      {activeSubTab === 'kereta' && (
        <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3.5 shadow-xs print-break-avoid">
          <div className="flex items-center gap-2">
            <Car className="w-4 h-4 text-gold-600" />
            <h2 className="text-base font-bold text-navy-900">
              Kalkulator Nombor Plat Kenderaan
            </h2>
          </div>
          <div>
            <label className="text-xs font-semibold text-navy-900 block mb-1">
              Masukkan Nombor Plat (Huruf + Angka)
            </label>
            <input
              type="text"
              value={keretaInput}
              onChange={(e) => setKeretaInput(e.target.value.toUpperCase())}
              placeholder="Contoh: WXY 6969"
              className="w-full min-h-[44px] rounded-xl border border-slate-200 px-3 text-sm font-mono uppercase text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-400"
            />
          </div>

          {keretaResult && (
            <div className="space-y-3">
              <div className="rounded-xl bg-navy-900 text-white p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-gold-300 font-semibold">
                    Plat Asas {keretaResult.asas} · Elemen {keretaResult.profile.elemen}
                  </p>
                  <h3 className="text-lg font-bold mt-0.5">
                    {keretaResult.profile.lambang}
                  </h3>
                  <p className="text-xs text-slate-300 tabular-nums mt-0.5">
                    Jumlah nilai huruf & digit: {keretaResult.sum} → {keretaResult.asas}
                  </p>
                </div>
                <span className="text-3xl font-extrabold text-gold-300 tabular-nums shrink-0">
                  {keretaResult.asas}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {keretaResult.breakdown.map((b, i) => (
                  <span
                    key={`${b.char}-${i}`}
                    className="px-2 py-1 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono tabular-nums text-navy-900"
                  >
                    {b.char}={b.value}
                  </span>
                ))}
              </div>

              <div className="space-y-2 text-xs text-slate-700 leading-relaxed">
                <p>
                  <strong className="text-navy-900">Karakter Kenderaan:</strong>{' '}
                  {keretaResult.profile.kereta.huraian}
                </p>
                <p>
                  <strong className="text-navy-900">Aspek Penjagaan:</strong>{' '}
                  {keretaResult.profile.kereta.masalah}
                </p>
                <p>
                  <strong className="text-navy-900">Warna Sesuai:</strong>{' '}
                  {keretaResult.profile.kereta.warnaSesuai.join(', ')}
                </p>
              </div>

              {(keretaResult.dielakkanMatches.length > 0 ||
                keretaResult.hujungTunggalDielakkan) && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-950">
                  <strong>Nota Hujung Plat:</strong>{' '}
                  {keretaResult.dielakkanMatches.length > 0 && (
                    <span>
                      Mengandungi pola hujung yang kerap dielakkan ({keretaResult.dielakkanMatches.join(', ')}).{' '}
                    </span>
                  )}
                  {keretaResult.hujungTunggalDielakkan && (
                    <span>
                      Digit terakhir ({keretaResult.lastDigit}) termasuk dalam siri 1–5 yang disarankan dipertimbangkan semula dalam rujukan klasik.
                    </span>
                  )}
                </div>
              )}

              <div className="rounded-xl bg-gold-50 border border-gold-200 p-3 text-xs text-slate-700">
                <strong className="text-navy-900">Tampalan ke Asas 8:</strong>{' '}
                {keretaResult.asas === 8
                  ? 'Plat sudah berada pada Asas 8 (tenaga urusan & kestabilan).'
                  : `Tambah angka tampalan ${keretaResult.tampalanKe8} untuk menyelaraskan ke Asas 8.`}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Kalkulator Nombor Telefon */}
      {activeSubTab === 'telefon' && (
        <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3.5 shadow-xs print-break-avoid">
          <div className="flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-gold-600" />
            <h2 className="text-base font-bold text-navy-900">
              Kalkulator Nombor Telefon
            </h2>
          </div>
          <div>
            <label className="text-xs font-semibold text-navy-900 block mb-1">
              Masukkan Nombor Telefon
            </label>
            <input
              type="tel"
              value={telefonInput}
              onChange={(e) => setTelefonInput(e.target.value)}
              placeholder="Contoh: 012-3457699"
              className="w-full min-h-[44px] rounded-xl border border-slate-200 px-3 text-sm font-mono text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-400"
            />
          </div>

          {telefonResult && (
            <div className="space-y-3">
              <div className="rounded-xl bg-navy-900 text-white p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-gold-300 font-semibold">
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
                <span className="text-3xl font-extrabold text-gold-300 tabular-nums shrink-0">
                  {telefonResult.asas}
                </span>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700 space-y-1">
                <p>
                  <strong className="text-navy-900">Cadangan Sarung Telefon:</strong>{' '}
                  {telefonResult.asasProfile.coverTelefon}
                </p>
                <p>
                  <strong className="text-navy-900">Contoh Hujung Disaran:</strong>{' '}
                  <span className="font-mono tabular-nums">
                    {TELEFON_HUJUNG_BAIK.join(', ')}
                  </span>
                </p>
              </div>

              {telefonResult.polaHujungPairs.length > 0 && (
                <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl px-3">
                  {telefonResult.polaHujungPairs.map((pair, idx) => (
                    <div key={`${pair.kod}-${idx}`} className="py-2 text-xs">
                      <span className="font-mono font-bold text-navy-900 tabular-nums">
                        Hujung {pair.kod}:
                      </span>{' '}
                      <span className="text-slate-600">{pair.huraian}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* Kitab Pati Rahsia */}
      {activeSubTab === 'pati' && (
        <PatiRahsiaSection defaultName={profileName} />
      )}

      {/* Primbon Nusantara */}
      {activeSubTab === 'primbon' && (
        <PrimbonSection birthIso={birthIso} />
      )}
    </div>
  );
}
