import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Calendar, ChevronDown, ChevronUp, Heart } from 'lucide-react';
import {
  calculateJodohLengkap,
  evaluateHariBaik,
  getWeton,
  primbonData,
} from '../utils/primbon';
import { cacheArchiveData } from '../utils/indexedDb';
import { PrimbonJodohPanel } from './PrimbonJodohPanel';

interface PrimbonSectionProps {
  birthIso: string;
}

export function PrimbonSection({ birthIso }: PrimbonSectionProps) {
  const [partnerIso, setPartnerIso] = useState('1990-05-15');
  const [targetEventIso, setTargetEventIso] = useState('2026-08-15');
  const [openChapter, setOpenChapter] = useState<string | null>('purwaka');

  useEffect(() => {
    void cacheArchiveData('primbon_adammakna_v1', primbonData);
  }, []);

  const weton = useMemo(() => getWeton(birthIso), [birthIso]);
  const jodohLengkap = useMemo(
    () => calculateJodohLengkap(birthIso, partnerIso),
    [birthIso, partnerIso],
  );
  const hariBaik = useMemo(
    () => evaluateHariBaik(targetEventIso),
    [targetEventIso],
  );

  return (
    <div className="space-y-4">
      {/* Kepala Modul */}
      <div className="rounded-2xl bg-navy-900 text-white p-4">
        <p className="text-[11px] uppercase tracking-wider text-gold-300 font-semibold">
          Warisan Budaya Nusantara
        </p>
        <h2 className="text-xl font-bold tracking-tight mt-0.5">
          Primbon Nusantara
        </h2>
        <p className="text-xs text-slate-300 mt-1">
          Terjemahan moden Bahasa Melayu · {primbonData.metadata.sumber}
        </p>
      </div>

      {/* Weton, Neptu & Palintangan */}
      {weton && (
        <div className="rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700/70 p-4 space-y-3 print-break-avoid">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-gold-600 dark:text-amber-400 font-semibold">
                Weton &amp; Neptu Lahir
              </p>
              <h3 className="text-xl font-bold text-navy-900 dark:text-white mt-0.5">
                {weton.hari} {weton.pasaran}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                {weton.hari} ({weton.neptuHari}) + {weton.pasaran} ({weton.neptuPasaran})
              </p>
            </div>
            <div className="rounded-xl bg-navy-900 text-gold-300 px-3.5 py-2 text-center shrink-0">
              <span className="text-[10px] uppercase text-slate-300 block">Neptu</span>
              <span className="text-2xl font-extrabold tabular-nums leading-none">
                {weton.neptuJumlah}
              </span>
            </div>
          </div>

          <div className="rounded-xl bg-gold-50 dark:bg-amber-950/30 border border-gold-200 dark:border-amber-800/50 p-3 space-y-1">
            <p className="text-xs font-bold text-navy-900 dark:text-amber-200">
              Palintangan: Lintang {weton.palintangan.lintang} ({weton.palintangan.lambang})
            </p>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {weton.palintangan.huraian}
            </p>
          </div>
        </div>
      )}

      {/* Ramalan Jodoh Lengkap (7 Kaedah + Petungan Pitu + Usia Perkahwinan 0–70 Tahun) */}
      <div className="rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700/70 p-4 space-y-4 print-break-avoid">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-rose-600 dark:text-rose-400" />
            <div>
              <h3 className="text-sm font-bold text-navy-900 dark:text-white">
                Primbon Jodoh Lengkap (7 Kaedah &amp; 0–70 Tahun)
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Pengiraan dinamik mengikut Kitab Primbon Betaljemur Adammakna
              </p>
            </div>
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-navy-900 dark:text-slate-200 block mb-1">
            Tarikh Lahir Pasangan
          </label>
          <input
            type="date"
            value={partnerIso}
            onChange={(e) => setPartnerIso(e.target.value)}
            className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-sm text-navy-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-gold-400"
          />
        </div>

        {jodohLengkap ? (
          <PrimbonJodohPanel
            result={jodohLengkap}
            label1="Anda"
            label2="Pasangan"
          />
        ) : (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Sila pilih tarikh lahir pasangan yang sah untuk memaparkan 7 kaedah petung jodoh dan ramalan usia perkahwinan.
          </p>
        )}
      </div>

      {/* Penilai Hari Baik */}
      <div className="rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700/70 p-4 space-y-3 print-break-avoid">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gold-600 dark:text-amber-400" />
          <h3 className="text-sm font-bold text-navy-900 dark:text-white">
            Semakan Hari Baik (Pindah Rumah, Berniaga &amp; Akad)
          </h3>
        </div>
        <div>
          <label className="text-xs font-semibold text-navy-900 dark:text-slate-200 block mb-1">
            Pilih Tarikh Cadangan
          </label>
          <input
            type="date"
            value={targetEventIso}
            onChange={(e) => setTargetEventIso(e.target.value)}
            className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-sm text-navy-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-gold-400"
          />
        </div>

        {hariBaik && (
          <div className="space-y-2.5">
            <p className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
              Tarikh pilihan jatuh pada{' '}
              <strong className="text-navy-900 dark:text-white">
                {hariBaik.weton.hari} {hariBaik.weton.pasaran}
              </strong>{' '}
              (Neptu <strong className="text-gold-600 dark:text-amber-400">{hariBaik.weton.neptuJumlah}</strong>).
            </p>
            {[
              { tajuk: 'Pindah Rumah', data: hariBaik.pindahRumah },
              { tajuk: 'Memulakan Perniagaan', data: hariBaik.berniaga },
              { tajuk: 'Majlis Akad & Pertunangan', data: hariBaik.majlisAkad },
            ].map((row) => (
              <div
                key={row.tajuk}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-3 flex items-start justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-navy-900 dark:text-white">{row.tajuk}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                    {row.data.catatan}
                  </p>
                </div>
                <span
                  className={`text-[11px] font-bold shrink-0 ${
                    row.data.sesuai
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-amber-700 dark:text-amber-400'
                  }`}
                >
                  {row.data.sesuai ? 'Sesuai' : 'Sederhana'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bab Terjemahan Bahasa Melayu Kitab Primbon */}
      <div className="rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700/70 p-4 space-y-2.5">
        <div className="flex items-center gap-2 mb-1">
          <BookOpen className="w-4 h-4 text-gold-600 dark:text-amber-400" />
          <h3 className="text-sm font-bold text-navy-900 dark:text-white">
            Ringkasan Bab Atassadhur Adammakna (Bahasa Melayu)
          </h3>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
          {primbonData.bab_kitab_melayu.map((bab) => {
            const isOpen = openChapter === bab.id;
            return (
              <div key={bab.id} className="bg-white dark:bg-slate-900/60">
                <button
                  type="button"
                  onClick={() => setOpenChapter(isOpen ? null : bab.id)}
                  className="w-full min-h-[48px] px-3.5 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-navy-900 dark:text-white">{bab.tajuk}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                      {bab.ringkasan}
                    </p>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-3.5 pb-3.5 pt-1 text-xs text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50/70 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800">
                    {bab.isi}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
