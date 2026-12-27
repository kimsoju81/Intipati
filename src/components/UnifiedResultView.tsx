import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  ChevronDown,
  ChevronUp,
  DollarSign,
  Grid2x2,
  Heart,
  Moon,
  ScrollText,
  Share2,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  ASAS_DATA,
  WARNA_AURA_BY_ELEMEN,
  WARNA_HEX,
} from '../data/metafizikData';
import {
  calculatePyramid,
  getKitaranTahunan,
  getStatusWang,
  type BirthDateParts,
} from '../utils/metafizik';
import { calculateMatrixDestiny, getArcanaInfo } from '../utils/matrixDestiny';
import { getWeton } from '../utils/primbon';
import {
  calculateAbjad,
  calculateBuruj,
  evaluatePatiCouple,
  getKetikaBintangTujuh,
  patiRahsiaData,
  type NamaHari,
} from '../utils/patiRahsia';
import { calculateCoupleAnalysis } from '../utils/compatibility';
import {
  evaluateZodiacCompatibility,
  getFullZodiacProfile,
} from '../utils/zodiak';
import { PyramidDiagram } from './PyramidDiagram';
import { MatrixDestinySvg } from './MatrixDestinySvg';
import { ZodiacDetailPanel } from './ZodiacDetailPanel';
import { PrimbonJodohPanel } from './PrimbonJodohPanel';
import type { HomeMode } from './HomeLanding';
import type { AppView } from './SideDrawer';

export interface PersonInput {
  name: string;
  parts: BirthDateParts;
}

interface UnifiedResultViewProps {
  mode: HomeMode;
  single: PersonInput;
  male: PersonInput;
  female: PersonInput;
  targetYear: number;
  onEditDates: () => void;
  onSaveResult: () => void;
  onShareSummary: () => void;
  onOpenModule: (view: AppView) => void;
  onToast?: (msg: string) => void;
}

type SingleAccordionKey = 'metafizik' | 'primbon' | 'matrix' | 'pati' | 'zodiak';
type CoupleAccordionKey = 'primbon' | 'zodiak' | 'metafizik' | 'matrix' | 'pati';

export function UnifiedResultView({
  mode,
  single,
  male,
  female,
  targetYear,
  onEditDates,
  onSaveResult,
  onShareSummary,
  onOpenModule,
  onToast,
}: UnifiedResultViewProps) {
  const [openSections, setOpenSections] = useState<Record<SingleAccordionKey, boolean>>({
    metafizik: true,
    primbon: false,
    matrix: false,
    pati: false,
    zodiak: false,
  });
  const [selectedMatrixZone, setSelectedMatrixZone] = useState<string>('E');
  const [zodiacTabChoice, setZodiacTabChoice] = useState<'barat' | 'cusp' | 'cina' | null>(null);

  const toggleSection = (key: SingleAccordionKey) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const [coupleOpen, setCoupleOpen] = useState<Record<CoupleAccordionKey, boolean>>({
    primbon: true,
    zodiak: false,
    metafizik: false,
    matrix: false,
    pati: false,
  });

  const toggleCoupleSection = (key: CoupleAccordionKey) => {
    setCoupleOpen((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // --- Pengiraan Mod Seorang ---
  const singlePyramid = useMemo(
    () => calculatePyramid(single.parts.day, single.parts.month, single.parts.year),
    [single.parts],
  );
  const singleAsas = ASAS_DATA[singlePyramid.O] ?? ASAS_DATA[1];
  const singleAura =
    WARNA_AURA_BY_ELEMEN[singlePyramid.elemen] ?? WARNA_AURA_BY_ELEMEN.Tanah;
  const singleKitaran = useMemo(
    () => getKitaranTahunan(single.parts.day, single.parts.month, targetYear),
    [single.parts, targetYear],
  );
  const singleStatusWang = getStatusWang(singlePyramid.R);
  const singleWeton = useMemo(() => getWeton(single.parts.iso), [single.parts.iso]);
  const singleMatrix = useMemo(
    () =>
      calculateMatrixDestiny(
        single.parts.day,
        single.parts.month,
        single.parts.year,
      ),
    [single.parts],
  );
  const singleAbjad = useMemo(() => calculateAbjad(single.name), [single.name]);
  const singleBuruj = useMemo(
    () => (singleAbjad.jumlah > 0 ? calculateBuruj(singleAbjad.jumlah, 0) : null),
    [singleAbjad.jumlah],
  );
  const singleKetika = useMemo(
    () => (singleWeton ? getKetikaBintangTujuh(singleWeton.hari) : []),
    [singleWeton],
  );
  const singleKhadam = useMemo(
    () =>
      singleWeton
        ? patiRahsiaData.khadam_hari.find((k) => k.hari === singleWeton.hari) ?? null
        : null,
    [singleWeton],
  );
  const singleZodiac = useMemo(
    () =>
      getFullZodiacProfile(
        single.parts.day,
        single.parts.month,
        single.parts.year,
      ),
    [single.parts],
  );

  // --- Pengiraan Mod Pasangan ---
  const couple = useMemo(
    () =>
      calculateCoupleAnalysis(
        {
          name: male.name,
          dob: male.parts.iso,
          day: male.parts.day,
          month: male.parts.month,
          year: male.parts.year,
        },
        {
          name: female.name,
          dob: female.parts.iso,
          day: female.parts.day,
          month: female.parts.month,
          year: female.parts.year,
        },
      ),
    [male, female],
  );
  const coupleZodiac = useMemo(
    () => evaluateZodiacCompatibility(male.parts, female.parts),
    [male.parts, female.parts],
  );

  const couplePati = useMemo(
    () =>
      evaluatePatiCouple({
        userName: male.name,
        userDob: male.parts,
        partnerName: female.name,
        partnerDob: female.parts,
      }),
    [male.name, male.parts, female.name, female.parts],
  );

  const actionRow = (
    <div className="pt-2 grid grid-cols-3 gap-2">
      <button
        type="button"
        onClick={onEditDates}
        className="min-h-[48px] px-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1.5 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 shrink-0" />
        <span className="truncate">Ubah Tarikh</span>
      </button>
      <button
        type="button"
        onClick={onSaveResult}
        className="min-h-[48px] px-3 rounded-2xl bg-sage-100 dark:bg-emerald-950/60 border border-sage-200 dark:border-emerald-800/60 text-xs font-bold text-sage-700 dark:text-emerald-300 flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
      >
        <Bookmark className="w-4 h-4 shrink-0" />
        <span className="truncate">Simpan Hasil</span>
      </button>
      <button
        type="button"
        onClick={onShareSummary}
        className="min-h-[48px] px-3 rounded-2xl bg-gradient-to-r from-lavender-500 to-indigo-400 text-white text-xs font-bold shadow-sm flex items-center justify-center gap-1.5 hover:opacity-95 transition-opacity"
      >
        <Share2 className="w-4 h-4 shrink-0" />
        <span className="truncate">Kongsi Ringkasan</span>
      </button>
    </div>
  );

  if (mode === 'pasangan') {
    const maleDisplay = male.name.trim() || 'Lelaki';
    const femaleDisplay = female.name.trim() || 'Perempuan';
    const maleWeton = couple.primbon?.w1;
    const femaleWeton = couple.primbon?.w2;

    const synergyBadgeClass =
      couple.metafizik.elemenSynergy.hubungan === 'Menyokong'
        ? 'bg-sage-100 text-sage-700 dark:bg-emerald-950/70 dark:text-emerald-300'
        : couple.metafizik.elemenSynergy.hubungan === 'Selaras'
        ? 'bg-lavender-100 text-lavender-600 dark:bg-violet-950/70 dark:text-violet-300'
        : 'bg-peach-100 text-peach-600 dark:bg-orange-950/70 dark:text-orange-300';

    return (
      <div className="space-y-4 animate-fade-in">
        {/* Ringkasan Pasangan Sebelah-Menyebelah */}
        <section className="glass-card rounded-3xl p-5 sm:p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-lavender-600 dark:text-lavender-300">
                Ringkasan Keserasian
              </p>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-0.5">
                {maleDisplay} &amp; {femaleDisplay}
              </h1>
            </div>
            <Heart className="w-6 h-6 text-rose-400 shrink-0" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-lavender-50/70 dark:bg-violet-950/30 border border-lavender-200/70 dark:border-violet-800/40 p-3.5 space-y-1.5">
              <p className="text-[11px] font-bold text-lavender-600 dark:text-lavender-300 uppercase tracking-wider">
                Lelaki
              </p>
              <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                {maleDisplay}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                {male.parts.formatted}
              </p>
              <div className="pt-1 space-y-0.5 text-xs text-slate-700 dark:text-slate-300">
                <p>
                  Asas <strong>{couple.metafizik.pyrMale.O}</strong> ({couple.metafizik.pyrMale.elemen})
                </p>
                {maleWeton && (
                  <p>
                    {maleWeton.hari} {maleWeton.pasaran} · <strong>{maleWeton.neptuJumlah}</strong>
                  </p>
                )}
                <p>
                  Matrix E: <strong>{couple.matrix.matMale.E}</strong> · O: <strong>{couple.matrix.matMale.O}</strong>
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  {coupleZodiac.male.barat.nama}
                  {coupleZodiac.male.cusp ? ` (${coupleZodiac.male.cusp.label_pendek})` : ''}
                  {' · '}{coupleZodiac.male.cina.entry.nama}
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-peach-50/80 dark:bg-orange-950/30 border border-peach-200/70 dark:border-orange-800/40 p-3.5 space-y-1.5">
              <p className="text-[11px] font-bold text-peach-600 dark:text-peach-300 uppercase tracking-wider">
                Perempuan
              </p>
              <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                {femaleDisplay}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                {female.parts.formatted}
              </p>
              <div className="pt-1 space-y-0.5 text-xs text-slate-700 dark:text-slate-300">
                <p>
                  Asas <strong>{couple.metafizik.pyrFemale.O}</strong> ({couple.metafizik.pyrFemale.elemen})
                </p>
                {femaleWeton && (
                  <p>
                    {femaleWeton.hari} {femaleWeton.pasaran} · <strong>{femaleWeton.neptuJumlah}</strong>
                  </p>
                )}
                <p>
                  Matrix E: <strong>{couple.matrix.matFemale.E}</strong> · O: <strong>{couple.matrix.matFemale.O}</strong>
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  {coupleZodiac.female.barat.nama}
                  {coupleZodiac.female.cusp ? ` (${coupleZodiac.female.cusp.label_pendek})` : ''}
                  {' · '}{coupleZodiac.female.cina.entry.nama}
                </p>
              </div>
            </div>
          </div>
        </section>

        {(() => {
          const rawColors = [
            ...coupleZodiac.male.barat.warna_sesuai,
            ...coupleZodiac.female.barat.warna_sesuai,
            ...coupleZodiac.male.cina.entry.warna_sesuai,
            ...coupleZodiac.female.cina.entry.warna_sesuai,
          ];
          const seenHex = new Set<string>();
          const harmonyColors = rawColors.filter((c) => {
            const key = c.hex.toLowerCase();
            if (seenHex.has(key)) return false;
            seenHex.add(key);
            return true;
          });

          const validHariSet = new Set<string>([
            'Ahad',
            'Isnin',
            'Selasa',
            'Rabu',
            'Khamis',
            'Jumaat',
            'Sabtu',
          ]);
          const hariSerasiList: NamaHari[] = Array.from(
            new Set<NamaHari>([
              'Jumaat',
              'Khamis',
              'Isnin',
              ...(maleWeton?.hari && validHariSet.has(maleWeton.hari)
                ? [maleWeton.hari as NamaHari]
                : []),
            ]),
          );
          const serasiPattern = /akad|nikah|kahwin|kasih|berbaik|harmoni|keluarga/i;
          const ketikaSerasiByHari = hariSerasiList.map((hari) => {
            const semuaJam = getKetikaBintangTujuh(hari);
            const matched = semuaJam.filter((item) =>
              serasiPattern.test(`${item.sifat} ${item.huraian}`),
            );
            const jamDipilih =
              matched.length > 0
                ? matched
                : semuaJam.filter((item) => /zuhrah|musytari/i.test(item.nama));
            return { hari, jamDipilih };
          });

          return (
            <>
              {/* Akordion 1: Primbon Jodoh (7 Kaedah & Usia Perkahwinan) */}
              <section className="glass-card rounded-3xl overflow-hidden shadow-sm">
                <button
                  type="button"
                  onClick={() => toggleCoupleSection('primbon')}
                  aria-expanded={coupleOpen.primbon}
                  className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-xl bg-sage-100 dark:bg-emerald-950/70 text-sage-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
                      <ScrollText className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                        Primbon Jodoh (7 Kaedah)
                      </h2>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate tabular-nums">
                        {couple.primbonLengkap
                          ? `Skor Purata ${couple.primbonLengkap.skorPurata.toFixed(1)}/5 · Ramalan 0–70 Tahun`
                          : couple.primbon
                          ? `${couple.primbon.w1.neptuJumlah} + ${couple.primbon.w2.neptuJumlah} = ${couple.primbon.jumlah} (baki ${couple.primbon.baki === 0 ? '8/0' : couple.primbon.baki})`
                          : 'Analisis weton pasangan'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {couple.primbonLengkap ? (
                      <span className="px-2.5 py-1 rounded-full bg-sage-100 dark:bg-emerald-950/70 text-sage-700 dark:text-emerald-300 text-xs font-extrabold tabular-nums">
                        {couple.primbonLengkap.skorPurata.toFixed(1)}★
                      </span>
                    ) : couple.primbon ? (
                      <span className="px-2.5 py-1 rounded-full bg-sage-100 dark:bg-emerald-950/70 text-sage-700 dark:text-emerald-300 text-xs font-extrabold">
                        {couple.primbon.hasil.nama}
                      </span>
                    ) : null}
                    {coupleOpen.primbon ? (
                      <ChevronUp className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </button>

                {coupleOpen.primbon && (
                  <div className="px-5 pb-5 pt-1 space-y-4 border-t border-slate-200/60 dark:border-slate-700/60">
                    {couple.primbonLengkap ? (
                      <PrimbonJodohPanel
                        result={couple.primbonLengkap}
                        label1={male.name || 'Lelaki'}
                        label2={female.name || 'Perempuan'}
                      />
                    ) : couple.primbon ? (
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
                            Neptu {couple.primbon.w1.neptuJumlah} + {couple.primbon.w2.neptuJumlah} = {couple.primbon.jumlah} (baki {couple.primbon.baki === 0 ? '8/0' : couple.primbon.baki})
                          </p>
                          <span className="px-2.5 py-0.5 rounded-full bg-sage-100 dark:bg-emerald-950/70 text-sage-700 dark:text-emerald-300 text-xs font-extrabold">
                            {couple.primbon.hasil.nama}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-slate-800 dark:text-white">
                          {couple.primbon.hasil.maksud}
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          {couple.primbon.hasil.huraian}
                        </p>
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Tarikh lahir lengkap diperlukan untuk kiraan Primbon Jodoh.
                      </p>
                    )}
                  </div>
                )}
              </section>

              {/* Akordion 2: Zodiak (Barat Biasa, Hibrid/Cusp & Cina) */}
              <section className="glass-card rounded-3xl overflow-hidden shadow-sm">
                <button
                  type="button"
                  onClick={() => toggleCoupleSection('zodiak')}
                  aria-expanded={coupleOpen.zodiak}
                  className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-xl bg-rose-100 dark:bg-rose-950/70 text-rose-600 dark:text-rose-300 flex items-center justify-center shrink-0">
                      <Star className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                        Zodiak (Barat, Hibrid &amp; Cina)
                      </h2>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {coupleZodiac.male.barat.nama} × {coupleZodiac.female.barat.nama} · {coupleZodiac.male.cina.entry.nama} × {coupleZodiac.female.cina.entry.nama}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-2.5 py-1 rounded-full bg-rose-100 dark:bg-rose-950/70 text-rose-600 dark:text-rose-300 text-xs font-extrabold tabular-nums">
                      {coupleZodiac.skor}%
                    </span>
                    {coupleOpen.zodiak ? (
                      <ChevronUp className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </button>

                {coupleOpen.zodiak && (
                  <div className="px-5 pb-5 pt-1 space-y-3.5 border-t border-slate-200/60 dark:border-slate-700/60">
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                          coupleZodiac.statusBarat === 'Sangat Serasi'
                            ? 'bg-sage-100 text-sage-700 dark:bg-emerald-950/70 dark:text-emerald-300'
                            : coupleZodiac.statusBarat === 'Saling Melengkapi'
                            ? 'bg-lavender-100 text-lavender-600 dark:bg-violet-950/70 dark:text-violet-300'
                            : 'bg-peach-100 text-peach-600 dark:bg-orange-950/70 dark:text-orange-300'
                        }`}
                      >
                        Barat: {coupleZodiac.statusBarat}
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                          coupleZodiac.statusCina === 'Sangat Serasi'
                            ? 'bg-sage-100 text-sage-700 dark:bg-emerald-950/70 dark:text-emerald-300'
                            : coupleZodiac.statusCina === 'Harmoni'
                            ? 'bg-lavender-100 text-lavender-600 dark:bg-violet-950/70 dark:text-violet-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                        }`}
                      >
                        Cina: {coupleZodiac.statusCina}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                      <div className="rounded-2xl bg-cream dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70 p-3 space-y-1">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-lavender-600 dark:text-lavender-300">
                          Zodiak {maleDisplay}
                        </p>
                        <p className="font-bold text-slate-900 dark:text-white">
                          {coupleZodiac.male.barat.nama} ({coupleZodiac.male.barat.elemen})
                        </p>
                        {coupleZodiac.male.cusp && (
                          <span className="inline-block px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-300 text-[10px] font-bold">
                            Hibrid: {coupleZodiac.male.cusp.label_pendek}
                          </span>
                        )}
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          Cina: {coupleZodiac.male.cina.entry.nama} · {coupleZodiac.male.cina.elemenTahun} ({coupleZodiac.male.cina.yinYang})
                        </p>
                      </div>

                      <div className="rounded-2xl bg-cream dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70 p-3 space-y-1">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-peach-600 dark:text-peach-300">
                          Zodiak {femaleDisplay}
                        </p>
                        <p className="font-bold text-slate-900 dark:text-white">
                          {coupleZodiac.female.barat.nama} ({coupleZodiac.female.barat.elemen})
                        </p>
                        {coupleZodiac.female.cusp && (
                          <span className="inline-block px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-300 text-[10px] font-bold">
                            Hibrid: {coupleZodiac.female.cusp.label_pendek}
                          </span>
                        )}
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          Cina: {coupleZodiac.female.cina.entry.nama} · {coupleZodiac.female.cina.elemenTahun} ({coupleZodiac.female.cina.yinYang})
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                      <div className="rounded-2xl bg-white/85 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-700/70 p-3 space-y-0.5">
                        <p className="font-bold text-slate-900 dark:text-white">Komunikasi</p>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                          {coupleZodiac.komunikasi}
                        </p>
                      </div>
                      <div className="rounded-2xl bg-white/85 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-700/70 p-3 space-y-0.5">
                        <p className="font-bold text-slate-900 dark:text-white">Emosi</p>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                          {coupleZodiac.emosi}
                        </p>
                      </div>
                      <div className="rounded-2xl bg-white/85 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-700/70 p-3 space-y-0.5">
                        <p className="font-bold text-slate-900 dark:text-white">Gaya Hidup</p>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                          {coupleZodiac.gaya_hidup}
                        </p>
                      </div>
                      <div className="rounded-2xl bg-white/85 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-700/70 p-3 space-y-0.5">
                        <p className="font-bold text-slate-900 dark:text-white">Kerjaya</p>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                          {coupleZodiac.kerjaya}
                        </p>
                      </div>
                      <div className="sm:col-span-2 rounded-2xl bg-rose-50/60 dark:bg-rose-950/25 border border-rose-200/70 dark:border-rose-800/40 p-3 space-y-0.5">
                        <p className="font-bold text-rose-600 dark:text-rose-300 flex items-center gap-1">
                          <Heart className="w-3.5 h-3.5" /> Keserasian Intim &amp; Emosi
                        </p>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                          {coupleZodiac.keserasian_intim}
                        </p>
                      </div>
                    </div>

                    {/* Rakan & Sosial Kedua-dua Pasangan */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                      <div className="rounded-2xl bg-cream dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70 p-3 space-y-1.5">
                        <p className="font-bold text-slate-900 dark:text-white">
                          Kawan &amp; Sosial · {maleDisplay}
                        </p>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                          <strong className="text-slate-800 dark:text-slate-200">Barat:</strong>{' '}
                          {coupleZodiac.male.barat.kawan} · {coupleZodiac.male.barat.sosial}
                        </p>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                          <strong className="text-slate-800 dark:text-slate-200">Cina:</strong>{' '}
                          {coupleZodiac.male.cina.entry.kawan} · {coupleZodiac.male.cina.entry.sosial}
                        </p>
                      </div>
                      <div className="rounded-2xl bg-cream dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70 p-3 space-y-1.5">
                        <p className="font-bold text-slate-900 dark:text-white">
                          Kawan &amp; Sosial · {femaleDisplay}
                        </p>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                          <strong className="text-slate-800 dark:text-slate-200">Barat:</strong>{' '}
                          {coupleZodiac.female.barat.kawan} · {coupleZodiac.female.barat.sosial}
                        </p>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                          <strong className="text-slate-800 dark:text-slate-200">Cina:</strong>{' '}
                          {coupleZodiac.female.cina.entry.kawan} · {coupleZodiac.female.cina.entry.sosial}
                        </p>
                      </div>
                    </div>

                    {/* Potensi Konflik & Musuh */}
                    <div className="rounded-2xl bg-amber-50/75 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-800/45 p-3.5 text-xs space-y-2">
                      <p className="font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        Potensi Konflik &amp; Cabaran Geseran
                      </p>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        {coupleZodiac.potensi_konflik}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-[11px] text-slate-600 dark:text-slate-300">
                        <div className="rounded-xl bg-white/75 dark:bg-slate-900/50 p-2.5 border border-amber-200/60 dark:border-amber-800/40">
                          <p className="font-bold text-slate-800 dark:text-white mb-0.5">
                            Cabaran {maleDisplay}
                          </p>
                          <p>Barat: {coupleZodiac.male.barat.musuh}</p>
                          <p className="mt-0.5">Cina: {coupleZodiac.male.cina.entry.musuh}</p>
                        </div>
                        <div className="rounded-xl bg-white/75 dark:bg-slate-900/50 p-2.5 border border-amber-200/60 dark:border-amber-800/40">
                          <p className="font-bold text-slate-800 dark:text-white mb-0.5">
                            Cabaran {femaleDisplay}
                          </p>
                          <p>Barat: {coupleZodiac.female.barat.musuh}</p>
                          <p className="mt-0.5">Cina: {coupleZodiac.female.cina.entry.musuh}</p>
                        </div>
                      </div>
                    </div>

                    {/* Nasihat Keharmonian */}
                    <div className="rounded-2xl bg-sage-50/75 dark:bg-emerald-950/30 border border-sage-200/70 dark:border-emerald-800/45 p-3.5 text-xs space-y-1">
                      <p className="font-bold text-sage-700 dark:text-emerald-300">
                        Nasihat Keharmonian
                      </p>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        {coupleZodiac.nasihat_keharmonian}
                      </p>
                    </div>

                    {/* Warna Harmoni Pasangan */}
                    {harmonyColors.length > 0 && (
                      <div className="rounded-2xl bg-cream dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70 p-3.5 space-y-2">
                        <p className="text-xs font-bold text-slate-900 dark:text-white">
                          Warna Harmoni Pasangan
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {harmonyColors.map((w) => (
                            <div
                              key={w.hex.toLowerCase()}
                              className="flex items-center gap-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 px-2.5 py-1.5"
                            >
                              <span
                                className="w-4 h-4 rounded-full border border-slate-300/80 dark:border-slate-600 shrink-0"
                                style={{ backgroundColor: w.hex }}
                                aria-hidden="true"
                              />
                              <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                                {w.nama}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => onOpenModule('zodiak')}
                      className="w-full min-h-[42px] rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200/70 dark:border-rose-800/50 text-xs font-bold text-rose-600 dark:text-rose-300 flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
                    >
                      Buka Modul Zodiak Penuh
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </section>

              {/* Akordion 3: Metafizik Pernomboran */}
              <section className="glass-card rounded-3xl overflow-hidden shadow-sm">
                <button
                  type="button"
                  onClick={() => toggleCoupleSection('metafizik')}
                  aria-expanded={coupleOpen.metafizik}
                  className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-xl bg-peach-100 dark:bg-orange-950/70 text-peach-600 dark:text-orange-300 flex items-center justify-center shrink-0">
                      <Grid2x2 className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                        Metafizik Pernomboran
                      </h2>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate tabular-nums">
                        Asas {couple.metafizik.pyrMale.O} + {couple.metafizik.pyrFemale.O} → Gabungan Asas {couple.metafizik.gabunganAsas}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${synergyBadgeClass}`}>
                      {couple.metafizik.elemenSynergy.hubungan}
                    </span>
                    {coupleOpen.metafizik ? (
                      <ChevronUp className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </button>

                {coupleOpen.metafizik && (
                  <div className="px-5 pb-5 pt-1 space-y-3.5 border-t border-slate-200/60 dark:border-slate-700/60 text-xs">
                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      <div className="rounded-2xl bg-lavender-50/70 dark:bg-violet-950/30 border border-lavender-200/70 dark:border-violet-800/40 p-3 space-y-0.5">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-lavender-600 dark:text-lavender-300">
                          {maleDisplay}
                        </p>
                        <p className="text-lg font-extrabold text-slate-900 dark:text-white tabular-nums">
                          Asas {couple.metafizik.pyrMale.O}
                        </p>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300">
                          Elemen {couple.metafizik.pyrMale.elemen}
                        </p>
                      </div>
                      <div className="rounded-2xl bg-peach-50/80 dark:bg-orange-950/30 border border-peach-200/70 dark:border-orange-800/40 p-3 space-y-0.5">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-peach-600 dark:text-peach-300">
                          {femaleDisplay}
                        </p>
                        <p className="text-lg font-extrabold text-slate-900 dark:text-white tabular-nums">
                          Asas {couple.metafizik.pyrFemale.O}
                        </p>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300">
                          Elemen {couple.metafizik.pyrFemale.elemen}
                        </p>
                      </div>
                    </div>

                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {couple.metafizik.elemenSynergy.ringkasan}
                    </p>

                    <div className="rounded-2xl bg-cream dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70 p-3.5 space-y-1">
                      <p className="font-bold text-slate-900 dark:text-white">
                        Aura Gabungan · Asas {couple.metafizik.gabunganAsas} ({couple.metafizik.gabunganAsasInfo.lambang})
                      </p>
                      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                        {couple.metafizik.gabunganAsasInfo.ringkasan}
                      </p>
                    </div>

                    {/* Ringkasan Pola 3 Digit */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {[
                        { label: maleDisplay, matches: couple.metafizik.pyrMale.pola3Matches },
                        { label: femaleDisplay, matches: couple.metafizik.pyrFemale.pola3Matches },
                      ].map((p) => (
                        <div
                          key={p.label}
                          className="rounded-2xl bg-white/85 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-700/70 p-3 space-y-1.5"
                        >
                          <p className="font-bold text-slate-900 dark:text-white">
                            Pola 3 Digit · {p.label}
                          </p>
                          {p.matches.length > 0 ? (
                            <ul className="space-y-1.5">
                              {p.matches.slice(0, 4).map((m) => (
                                <li
                                  key={`${m.kumpulan}-${m.tajuk}`}
                                  className="text-[11px] leading-snug text-slate-600 dark:text-slate-300"
                                >
                                  <span className="font-bold text-slate-800 dark:text-white">
                                    {m.tajuk}
                                  </span>{' '}
                                  <span className="text-slate-500 dark:text-slate-400">
                                    ({m.kumpulan}: {m.ditemui.join(', ')})
                                  </span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                              Tiada pola 3 digit dominan dikesan.
                            </p>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div className="rounded-2xl bg-white/85 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-700/70 p-3 space-y-0.5">
                        <p className="font-bold text-slate-900 dark:text-white">
                          Dinamik Kewangan
                        </p>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                          {couple.metafizik.dinamikKewangan}
                        </p>
                      </div>
                      <div className="rounded-2xl bg-white/85 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-700/70 p-3 space-y-0.5">
                        <p className="font-bold text-slate-900 dark:text-white">
                          Dinamik Komunikasi
                        </p>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                          {couple.metafizik.dinamikKomunikasi}
                        </p>
                      </div>
                    </div>

                    {/* Kotak Amaran Metafizik Hutang */}
                    <div
                      className={`rounded-2xl border p-3.5 space-y-1 ${
                        couple.metafizik.hasHutangWarning
                          ? 'bg-amber-50/90 dark:bg-amber-950/35 border-amber-300/80 dark:border-amber-700/60'
                          : 'bg-sage-50/75 dark:bg-emerald-950/30 border-sage-200/70 dark:border-emerald-800/45'
                      }`}
                    >
                      <p
                        className={`font-bold flex items-center gap-1.5 ${
                          couple.metafizik.hasHutangWarning
                            ? 'text-amber-800 dark:text-amber-300'
                            : 'text-sage-700 dark:text-emerald-300'
                        }`}
                      >
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        Semakan Metafizik Hutang (Asas 1, 4 &amp; 7)
                      </p>
                      {couple.metafizik.hasHutangWarning &&
                        couple.metafizik.hutangPemilik.length > 0 && (
                          <p className="text-[11px] font-semibold text-amber-900 dark:text-amber-200">
                            Dikesan pada: {couple.metafizik.hutangPemilik.join(' & ')}
                          </p>
                        )}
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        {couple.metafizik.nasihatHutang}
                      </p>
                    </div>
                  </div>
                )}
              </section>

              {/* Akordion 4: Matrix Destiny */}
              <section className="glass-card rounded-3xl overflow-hidden shadow-sm">
                <button
                  type="button"
                  onClick={() => toggleCoupleSection('matrix')}
                  aria-expanded={coupleOpen.matrix}
                  className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-xl bg-lavender-100 dark:bg-violet-950/70 text-lavender-600 dark:text-violet-300 flex items-center justify-center shrink-0">
                      <Sparkles className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                        Matrix Destiny
                      </h2>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate tabular-nums">
                        Zon Selesa E: {couple.matrix.titikWatak} · Hubungan O: {couple.matrix.titikHubungan} · Material P: {couple.matrix.titikMaterial}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-2.5 py-1 rounded-full bg-lavender-100 dark:bg-violet-950/70 text-lavender-600 dark:text-violet-300 text-xs font-extrabold tabular-nums">
                      Arcana {couple.matrix.titikHubungan}
                    </span>
                    {coupleOpen.matrix ? (
                      <ChevronUp className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </button>

                {coupleOpen.matrix && (
                  <div className="px-5 pb-5 pt-1 space-y-3.5 border-t border-slate-200/60 dark:border-slate-700/60 text-xs">
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 pt-1">
                      Perbandingan sebelah-menyebelah serta 4 titik pertemuan tenaga pasangan (julat 1–22).
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {[
                        {
                          label: 'Zon Selesa (E)',
                          mNum: couple.matrix.matMale.E,
                          mInfo: couple.matrix.maleE,
                          fNum: couple.matrix.matFemale.E,
                          fInfo: couple.matrix.femaleE,
                        },
                        {
                          label: 'Potret Diri (A)',
                          mNum: couple.matrix.matMale.A,
                          mInfo: couple.matrix.maleA,
                          fNum: couple.matrix.matFemale.A,
                          fInfo: couple.matrix.femaleA,
                        },
                        {
                          label: 'Zon Hubungan (O)',
                          mNum: couple.matrix.matMale.O,
                          mInfo: couple.matrix.maleO,
                          fNum: couple.matrix.matFemale.O,
                          fInfo: couple.matrix.femaleO,
                        },
                        {
                          label: 'Zon Material / Kewangan (P)',
                          mNum: couple.matrix.matMale.P,
                          mInfo: couple.matrix.maleP,
                          fNum: couple.matrix.matFemale.P,
                          fInfo: couple.matrix.femaleP,
                        },
                      ].map((row) => (
                        <div
                          key={row.label}
                          className="rounded-2xl bg-white/85 dark:bg-slate-900/55 border border-slate-200/70 dark:border-slate-700/70 p-3 space-y-1.5"
                        >
                          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            {row.label}
                          </p>
                          <div className="grid grid-cols-2 gap-2">
                            <div className="rounded-xl bg-lavender-50/70 dark:bg-violet-950/30 p-2">
                              <p className="text-[10px] font-bold text-lavender-600 dark:text-lavender-300 truncate">
                                {maleDisplay}
                              </p>
                              <p className="text-sm font-extrabold text-slate-900 dark:text-white tabular-nums">
                                {row.mNum}
                              </p>
                              <p className="text-[10px] text-slate-600 dark:text-slate-300 leading-snug">
                                {row.mInfo.nama_melayu}
                              </p>
                            </div>
                            <div className="rounded-xl bg-peach-50/80 dark:bg-orange-950/30 p-2">
                              <p className="text-[10px] font-bold text-peach-600 dark:text-peach-300 truncate">
                                {femaleDisplay}
                              </p>
                              <p className="text-sm font-extrabold text-slate-900 dark:text-white tabular-nums">
                                {row.fNum}
                              </p>
                              <p className="text-[10px] text-slate-600 dark:text-slate-300 leading-snug">
                                {row.fInfo.nama_melayu}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 pt-1">
                      4 Titik Pertemuan Tenaga Gabungan
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div className="rounded-2xl bg-cream dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70 p-3 space-y-1">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Potret Gabungan (A1+A2)
                        </p>
                        <p className="text-xl font-extrabold text-slate-800 dark:text-white tabular-nums">
                          {couple.matrix.titikPotret}
                        </p>
                        <p className="text-xs font-bold text-slate-800 dark:text-white leading-snug">
                          {couple.matrix.arcanaPotret.nama_melayu}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                          {couple.matrix.arcanaPotret.kata_kunci}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-cream dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70 p-3 space-y-1">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-lavender-600 dark:text-lavender-300">
                          Titik Watak (E1+E2)
                        </p>
                        <p className="text-xl font-extrabold text-lavender-600 dark:text-lavender-300 tabular-nums">
                          {couple.matrix.titikWatak}
                        </p>
                        <p className="text-xs font-bold text-slate-800 dark:text-white leading-snug">
                          {couple.matrix.arcanaWatak.nama_melayu}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                          {couple.matrix.arcanaWatak.kata_kunci}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-rose-50/70 dark:bg-rose-950/25 border border-rose-200/70 dark:border-rose-800/40 p-3 space-y-1">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-rose-500 dark:text-rose-300 flex items-center gap-1">
                          <Heart className="w-3 h-3" /> Hubungan (O1+O2)
                        </p>
                        <p className="text-xl font-extrabold text-rose-600 dark:text-rose-300 tabular-nums">
                          {couple.matrix.titikHubungan}
                        </p>
                        <p className="text-xs font-bold text-slate-800 dark:text-white leading-snug">
                          {couple.matrix.arcanaHubungan.nama_melayu}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                          {couple.matrix.arcanaHubungan.kata_kunci}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-sage-50/70 dark:bg-emerald-950/25 border border-sage-200/70 dark:border-emerald-800/40 p-3 space-y-1">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-sage-700 dark:text-emerald-300 flex items-center gap-1">
                          <DollarSign className="w-3 h-3" /> Material (P1+P2)
                        </p>
                        <p className="text-xl font-extrabold text-sage-700 dark:text-emerald-300 tabular-nums">
                          {couple.matrix.titikMaterial}
                        </p>
                        <p className="text-xs font-bold text-slate-800 dark:text-white leading-snug">
                          {couple.matrix.arcanaMaterial.nama_melayu}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                          {couple.matrix.arcanaMaterial.kata_kunci}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-lavender-50/70 dark:bg-violet-950/30 border border-lavender-200/70 dark:border-violet-800/45 p-3.5 space-y-1">
                      <p className="font-bold text-lavender-700 dark:text-lavender-300">
                        Sinergi Positif &amp; Cabaran Karma Pasangan
                      </p>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        <strong>Kekuatan bersama:</strong> Gabungan tenaga Arcana {couple.matrix.titikWatak} ({couple.matrix.arcanaWatak.nama_melayu}) dan {couple.matrix.titikHubungan} ({couple.matrix.arcanaHubungan.nama_melayu}) membentuk asas persefahaman apabila kedua-dua pihak selaras dengan nilai {couple.matrix.arcanaWatak.kata_kunci.toLowerCase()}.
                      </p>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        <strong>Cabaran karma:</strong> Elakkan membiarkan sisi keterlaluan Arcana {couple.matrix.titikPotret} ({couple.matrix.arcanaPotret.nama_melayu}) dan {couple.matrix.titikMaterial} ({couple.matrix.arcanaMaterial.nama_melayu}) menguasai keputusan kewangan atau emosi. Rundingan tenang dan tanggungjawab seimbang membuka jalan rezeki bersama.
                      </p>
                    </div>
                  </div>
                )}
              </section>

              {/* Akordion 5: Pati Rahsia (Kitab) */}
              <section className="glass-card rounded-3xl overflow-hidden shadow-sm">
                <button
                  type="button"
                  onClick={() => toggleCoupleSection('pati')}
                  aria-expanded={coupleOpen.pati}
                  className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
                      <Moon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                        Pati Rahsia (Kitab)
                      </h2>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {couplePati.methodLabel} · {couplePati.status}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 text-xs font-extrabold tabular-nums">
                      {couplePati.skor}%
                    </span>
                    {coupleOpen.pati ? (
                      <ChevronUp className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </button>

                {coupleOpen.pati && (
                  <div className="px-5 pb-5 pt-1 space-y-3.5 border-t border-slate-200/60 dark:border-slate-700/60">
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Kaedah: {couplePati.methodLabel}
                      </p>
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-[11px] font-bold">
                        {couplePati.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="rounded-2xl bg-slate-50/90 dark:bg-slate-800/60 p-3 border border-slate-200/70 dark:border-slate-700/60">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 truncate">
                          {maleDisplay}
                        </p>
                        <p className="font-bold text-slate-900 dark:text-white mt-1">
                          {couplePati.userBuruj.buruj}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          {couplePati.userBuruj.tabiat}
                        </p>
                      </div>
                      <div className="rounded-2xl bg-slate-50/90 dark:bg-slate-800/60 p-3 border border-slate-200/70 dark:border-slate-700/60">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 truncate">
                          {femaleDisplay}
                        </p>
                        <p className="font-bold text-slate-900 dark:text-white mt-1">
                          {couplePati.partnerBuruj.buruj}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          {couplePati.partnerBuruj.tabiat}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {couplePati.ringkasan}
                    </p>
                    <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-800/40 rounded-2xl p-3">
                      <span className="font-bold">Nasihat: </span>
                      {couplePati.nasihat}
                    </p>

                    {/* Hari & Jam Serasi (Ketika Bintang Tujuh) */}
                    <div className="space-y-2 pt-1">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                        Hari &amp; Jam Serasi (Ketika Bintang Tujuh)
                      </p>
                      <div className="space-y-2">
                        {ketikaSerasiByHari.map(({ hari, jamDipilih }) => (
                          <div
                            key={hari}
                            className="rounded-2xl bg-white/85 dark:bg-slate-900/55 border border-amber-200/60 dark:border-amber-800/40 p-3 space-y-1.5"
                          >
                            <p className="text-xs font-bold text-slate-900 dark:text-white">
                              Hari {hari}
                            </p>
                            {jamDipilih.length > 0 ? (
                              <div className="space-y-1.5">
                                {jamDipilih.slice(0, 4).map((jam) => (
                                  <div
                                    key={`${hari}-${jam.jamKe}`}
                                    className="rounded-xl bg-amber-50/60 dark:bg-amber-950/25 px-2.5 py-2 text-[11px] leading-snug"
                                  >
                                    <p className="font-bold text-amber-900 dark:text-amber-200">
                                      Jam ke-{jam.jamKe} ({jam.masa}) · {jam.nama}
                                    </p>
                                    <p className="text-slate-600 dark:text-slate-300 mt-0.5">
                                      {jam.huraian}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                                Tiada ketika khusus dipadankan bagi hari ini.
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenModule('pati')}
                      className="w-full min-h-[42px] rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/70 dark:border-amber-800/50 text-xs font-bold text-amber-800 dark:text-amber-300 flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
                    >
                      Buka Modul Pati Rahsia Penuh
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </section>
            </>
          );
        })()}

        {actionRow}
      </div>
    );
  }

  // --- MOD SEORANG ---
  const displayName = single.name.trim() || 'Profil Peribadi';
  const arcanaE = getArcanaInfo(singleMatrix.E);
  const arcanaA = getArcanaInfo(singleMatrix.A);
  const arcanaO = getArcanaInfo(singleMatrix.O);
  const arcanaP = getArcanaInfo(singleMatrix.P);

  const effectiveZodiacTab: 'barat' | 'cusp' | 'cina' =
    zodiacTabChoice === 'cusp' && !singleZodiac.cusp
      ? 'barat'
      : zodiacTabChoice ?? (singleZodiac.cusp ? 'cusp' : 'barat');

  const activeZodiacEntry =
    effectiveZodiacTab === 'cina'
      ? singleZodiac.cina.entry
      : effectiveZodiacTab === 'cusp' && singleZodiac.cusp
      ? singleZodiac.cusp
      : singleZodiac.barat;

  const activeZodiacMeta =
    effectiveZodiacTab === 'cina'
      ? `Tahun Cina ${singleZodiac.cina.tahunCina} · Elemen ${singleZodiac.cina.elemenTahun} (${singleZodiac.cina.yinYang})${
          singleZodiac.cina.sebelumTbc
            ? ` · Lahir sebelum TBC (${singleZodiac.cina.tarikhTbc})`
            : ''
        }`
      : effectiveZodiacTab === 'cusp' && singleZodiac.cusp
      ? `Peralihan ±3 hari antara ${singleZodiac.cusp.tanda_1} dan ${singleZodiac.cusp.tanda_2}`
      : singleZodiac.cusp
      ? `Nota: Tarikh ini juga berada dalam julat Hibrid (${singleZodiac.cusp.label_pendek}).`
      : undefined;

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Kad Ringkasan Eksekutif */}
      <section className="glass-card rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-lavender-600 dark:text-lavender-300">
              Ringkasan Eksekutif
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white truncate mt-0.5">
              {displayName}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
              Tarikh Lahir: {single.parts.formatted}
            </p>
          </div>
          <span className="shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br from-lavender-500 to-indigo-400 text-white text-xl font-extrabold flex items-center justify-center shadow-sm tabular-nums">
            {singlePyramid.O}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="rounded-2xl bg-peach-50/80 dark:bg-orange-950/25 border border-peach-200/70 dark:border-orange-800/40 p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-peach-600 dark:text-peach-300">
              Metafizik
            </p>
            <p className="text-lg font-extrabold text-slate-900 dark:text-white tabular-nums leading-tight mt-0.5">
              Asas {singlePyramid.O}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              {singlePyramid.elemen}
            </p>
          </div>

          <div className="rounded-2xl bg-sage-50/80 dark:bg-emerald-950/25 border border-sage-200/70 dark:border-emerald-800/40 p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-sage-700 dark:text-emerald-300">
              Primbon
            </p>
            <p className="text-sm font-extrabold text-slate-900 dark:text-white leading-tight mt-1 truncate">
              {singleWeton ? `${singleWeton.hari} ${singleWeton.pasaran}` : '—'}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
              {singleWeton ? `Neptu ${singleWeton.neptuJumlah}` : 'Tiada data'}
            </p>
          </div>

          <div className="rounded-2xl bg-lavender-50/80 dark:bg-violet-950/25 border border-lavender-200/70 dark:border-violet-800/40 p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-lavender-600 dark:text-lavender-300">
              Matrix Destiny
            </p>
            <p className="text-lg font-extrabold text-slate-900 dark:text-white tabular-nums leading-tight mt-0.5">
              Arcana {singleMatrix.E}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              {arcanaE.nama_melayu}
            </p>
          </div>

          <div className="rounded-2xl bg-slate-100/80 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/70 p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              Pati Rahsia
            </p>
            <p className="text-sm font-extrabold text-slate-900 dark:text-white leading-tight mt-1 truncate">
              {singleBuruj ? singleBuruj.info.buruj : singleWeton ? singleWeton.hari : 'Panduan'}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              {singleBuruj ? `Tabiat ${singleBuruj.info.tabiat}` : 'Isi nama Jawi/Arab'}
            </p>
          </div>
        </div>

        {/* Ringkasan Pantas Zodiak */}
        <button
          type="button"
          onClick={() => setOpenSections((prev) => ({ ...prev, zodiak: true }))}
          className="w-full rounded-2xl bg-rose-50/75 dark:bg-rose-950/25 border border-rose-200/70 dark:border-rose-800/40 px-3.5 py-2.5 flex items-center justify-between gap-2 text-left hover:opacity-95 transition-opacity"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-7 h-7 rounded-xl bg-rose-100 dark:bg-rose-950/70 text-rose-600 dark:text-rose-300 flex items-center justify-center shrink-0">
              <Star className="w-3.5 h-3.5" />
            </span>
            <div className="min-w-0 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
              <span className="font-bold text-slate-900 dark:text-white">
                Zodiak: {singleZodiac.barat.nama}
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                · {singleZodiac.cina.entry.nama} ({singleZodiac.cina.elemenTahun})
              </span>
              {singleZodiac.cusp && (
                <span className="px-2 py-0.5 rounded-full bg-lavender-100 dark:bg-violet-950/80 text-lavender-600 dark:text-violet-300 text-[10px] font-bold">
                  Hibrid: {singleZodiac.cusp.label_pendek}
                </span>
              )}
            </div>
          </div>
          <span className="text-[11px] font-bold text-rose-600 dark:text-rose-300 shrink-0">
            Lihat
          </span>
        </button>
      </section>

      {/* Accordion 1: Metafizik */}
      <section className="glass-card rounded-3xl overflow-hidden shadow-sm">
        <button
          type="button"
          onClick={() => toggleSection('metafizik')}
          aria-expanded={openSections.metafizik}
          className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-peach-100 dark:bg-orange-950/70 text-peach-600 dark:text-orange-300 flex items-center justify-center shrink-0">
              <Grid2x2 className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Metafizik Sains Pernomboran
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Piramid, Asas {singlePyramid.O}, Pola, Warna Aura &amp; Kitaran {targetYear}
              </p>
            </div>
          </div>
          {openSections.metafizik ? (
            <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
          )}
        </button>

        {openSections.metafizik && (
          <div className="px-5 pb-5 pt-1 space-y-4 border-t border-slate-200/60 dark:border-slate-700/60">
            {singlePyramid.hasHutangWarning && (
              <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 p-3.5 flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-200">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                <div>
                  <p className="font-bold">Amaran Metafizik Hutang (Asas {singlePyramid.O})</p>
                  <p className="mt-0.5 leading-relaxed opacity-90">
                    Individu Asas 1, 4 dan 7 disarankan mengurus pinjaman, jaminan dan aliran tunai secara berdisiplin serta menyimpan dana kecemasan tetap.
                  </p>
                </div>
              </div>
            )}

            <div className="rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70 p-2 sm:p-3 overflow-x-auto">
              <PyramidDiagram pyramid={singlePyramid} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-2xl bg-sage-50/70 dark:bg-emerald-950/25 border border-sage-200/70 dark:border-emerald-800/40 p-3.5 space-y-1">
                <p className="font-bold text-sage-700 dark:text-emerald-300">Kelebihan (Pro)</p>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{singleAsas.pro}</p>
              </div>
              <div className="rounded-2xl bg-rose-50/60 dark:bg-rose-950/25 border border-rose-200/70 dark:border-rose-800/40 p-3.5 space-y-1">
                <p className="font-bold text-rose-700 dark:text-rose-300">Cabaran (Kontra)</p>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{singleAsas.kontra}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-2xl bg-cream dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70 p-3.5 space-y-2">
                <p className="font-bold text-slate-800 dark:text-white">
                  Warna Aura ({singleAura.elemen})
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {singleAura.wow.map((c) => (
                    <span
                      key={c}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200"
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-slate-300"
                        style={{ backgroundColor: WARNA_HEX[c] ?? '#94a3b8' }}
                      />
                      {c}
                    </span>
                  ))}
                  {singleAura.energi.map((c) => (
                    <span
                      key={c}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] text-slate-600 dark:text-slate-300"
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-slate-300"
                        style={{ backgroundColor: WARNA_HEX[c] ?? '#94a3b8' }}
                      />
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-cream dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70 p-3.5 space-y-1">
                <p className="font-bold text-slate-800 dark:text-white">
                  Kitaran Tahunan {targetYear} · Nombor {singleKitaran.nomborKitaran}
                </p>
                <p className="text-[11px] font-semibold text-lavender-600 dark:text-lavender-300">
                  {singleKitaran.info.kataKunci} ({singleKitaran.info.status})
                </p>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {singleKitaran.info.nasihat}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-800 dark:text-white">
                Pola Kombinasi Dikesan ({singlePyramid.pola3Matches.length}) · Puncak R={singlePyramid.R} ({singleStatusWang.tajuk})
              </p>
              {singlePyramid.pola3Matches.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {singlePyramid.pola3Matches.slice(0, 8).map((p) => (
                    <span
                      key={p.kumpulan}
                      className="px-2.5 py-1 rounded-full bg-lavender-50 dark:bg-violet-950/60 border border-lavender-200/70 dark:border-violet-800/50 text-[11px] font-semibold text-lavender-600 dark:text-violet-300"
                    >
                      {p.ditemui.join('/')} · {p.tajuk}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Tiada pola 3 angka utama dikesan pada struktur teras.
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => onOpenModule('metafizik')}
              className="w-full min-h-[42px] rounded-2xl bg-peach-50 dark:bg-orange-950/40 border border-peach-200/70 dark:border-orange-800/50 text-xs font-bold text-peach-600 dark:text-orange-300 flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
            >
              Buka Modul Metafizik Penuh (Rumah, Kereta, Telefon)
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </section>

      {/* Accordion 2: Primbon */}
      <section className="glass-card rounded-3xl overflow-hidden shadow-sm">
        <button
          type="button"
          onClick={() => toggleSection('primbon')}
          aria-expanded={openSections.primbon}
          className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-sage-100 dark:bg-emerald-950/70 text-sage-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
              <ScrollText className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Primbon Nusantara
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                {singleWeton
                  ? `${singleWeton.hari} ${singleWeton.pasaran} · Neptu ${singleWeton.neptuJumlah} · Lintang ${singleWeton.palintangan.lintang}`
                  : 'Weton, Neptu & Palintangan'}
              </p>
            </div>
          </div>
          {openSections.primbon ? (
            <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
          )}
        </button>

        {openSections.primbon && singleWeton && (
          <div className="px-5 pb-5 pt-3 space-y-3 border-t border-slate-200/60 dark:border-slate-700/60">
            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-2xl bg-cream dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70 p-3">
                <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase">Hari</p>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white mt-0.5">
                  {singleWeton.hari}
                </p>
                <p className="text-[11px] text-sage-700 dark:text-emerald-300 tabular-nums">
                  Neptu {singleWeton.neptuHari}
                </p>
              </div>
              <div className="rounded-2xl bg-cream dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70 p-3">
                <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase">Pasaran</p>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white mt-0.5">
                  {singleWeton.pasaran}
                </p>
                <p className="text-[11px] text-sage-700 dark:text-emerald-300 tabular-nums">
                  Neptu {singleWeton.neptuPasaran}
                </p>
              </div>
              <div className="rounded-2xl bg-sage-50 dark:bg-emerald-950/40 border border-sage-200/70 dark:border-emerald-800/50 p-3">
                <p className="text-[10px] font-bold text-sage-700 dark:text-emerald-300 uppercase">Jumlah</p>
                <p className="text-lg font-extrabold text-sage-700 dark:text-emerald-300 tabular-nums mt-0.5">
                  {singleWeton.neptuJumlah}
                </p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">
                  Weton Lahir
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-cream dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70 p-3.5 text-xs space-y-1">
              <p className="font-bold text-slate-800 dark:text-white">
                Palintangan: {singleWeton.palintangan.lintang} ({singleWeton.palintangan.lambang})
              </p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {singleWeton.palintangan.huraian}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenModule('primbon')}
              className="w-full min-h-[42px] rounded-2xl bg-sage-50 dark:bg-emerald-950/40 border border-sage-200/70 dark:border-emerald-800/50 text-xs font-bold text-sage-700 dark:text-emerald-300 flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
            >
              Buka Modul Primbon Penuh (Jodoh &amp; Hari Baik)
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </section>

      {/* Accordion 3: Matrix Destiny */}
      <section className="glass-card rounded-3xl overflow-hidden shadow-sm">
        <button
          type="button"
          onClick={() => toggleSection('matrix')}
          aria-expanded={openSections.matrix}
          className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-lavender-100 dark:bg-violet-950/70 text-lavender-600 dark:text-violet-300 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Matrix Destiny
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                E={singleMatrix.E} ({arcanaE.nama_melayu}) · ❤️ O={singleMatrix.O} · $ P={singleMatrix.P} · Karma {singleMatrix.karmicTailCode}
              </p>
            </div>
          </div>
          {openSections.matrix ? (
            <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
          )}
        </button>

        {openSections.matrix && (
          <div className="px-5 pb-5 pt-3 space-y-4 border-t border-slate-200/60 dark:border-slate-700/60">
            <MatrixDestinySvg
              matrix={singleMatrix}
              selectedZone={selectedMatrixZone}
              onSelectZone={setSelectedMatrixZone}
              onToast={onToast}
            />

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-2xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/70 dark:border-amber-800/40 p-3">
                <p className="text-[10px] font-bold uppercase text-amber-700 dark:text-amber-300">
                  Zon Selesa (E)
                </p>
                <p className="font-bold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                  {singleMatrix.E} · {arcanaE.nama_melayu}
                </p>
              </div>
              <div className="rounded-2xl bg-lavender-50/70 dark:bg-violet-950/25 border border-lavender-200/70 dark:border-violet-800/40 p-3">
                <p className="text-[10px] font-bold uppercase text-lavender-600 dark:text-lavender-300">
                  Potret Diri (A)
                </p>
                <p className="font-bold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                  {singleMatrix.A} · {arcanaA.nama_melayu}
                </p>
              </div>
              <div className="rounded-2xl bg-rose-50/70 dark:bg-rose-950/25 border border-rose-200/70 dark:border-rose-800/40 p-3">
                <p className="text-[10px] font-bold uppercase text-rose-600 dark:text-rose-300 flex items-center gap-1">
                  <Heart className="w-3 h-3" /> Hubungan (O)
                </p>
                <p className="font-bold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                  {singleMatrix.O} · {arcanaO.nama_melayu}
                </p>
              </div>
              <div className="rounded-2xl bg-sage-50/70 dark:bg-emerald-950/25 border border-sage-200/70 dark:border-emerald-800/40 p-3">
                <p className="text-[10px] font-bold uppercase text-sage-700 dark:text-emerald-300 flex items-center gap-1">
                  <DollarSign className="w-3 h-3" /> Kewangan (P)
                </p>
                <p className="font-bold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                  {singleMatrix.P} · {arcanaP.nama_melayu}
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-cream dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70 p-3.5 text-xs">
              <p className="font-bold text-slate-800 dark:text-white">
                Ekor Karma (D-M-T): <span className="tabular-nums text-lavender-600 dark:text-lavender-300">{singleMatrix.karmicTailCode}</span>
              </p>
              <p className="text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                Tiga angka ini menggambarkan corak pelajaran hidup yang wajar diberi perhatian supaya potensi positif lebih mudah berkembang.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenModule('matrix')}
              className="w-full min-h-[42px] rounded-2xl bg-lavender-50 dark:bg-violet-950/40 border border-lavender-200/70 dark:border-violet-800/50 text-xs font-bold text-lavender-600 dark:text-violet-300 flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
            >
              Buka Tafsiran Penuh 22 Arcana
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </section>

      {/* Accordion 4: Pati Rahsia */}
      <section className="glass-card rounded-3xl overflow-hidden shadow-sm">
        <button
          type="button"
          onClick={() => toggleSection('pati')}
          aria-expanded={openSections.pati}
          className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center shrink-0">
              <Moon className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Kitab Pati Rahsia
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                {singleWeton ? `Ketika Bintang Tujuh hari ${singleWeton.hari}` : 'Ketika & Buruj'}
                {singleBuruj ? ` · ${singleBuruj.info.buruj}` : ''}
              </p>
            </div>
          </div>
          {openSections.pati ? (
            <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
          )}
        </button>

        {openSections.pati && (
          <div className="px-5 pb-5 pt-3 space-y-3 border-t border-slate-200/60 dark:border-slate-700/60">
            {singleKhadam && (
              <div className="rounded-2xl bg-cream dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70 p-3.5 flex items-center justify-between gap-3">
                <div className="text-xs space-y-0.5">
                  <p className="font-bold text-slate-800 dark:text-white">
                    Hari {singleKhadam.hari} · Bintang {singleKhadam.bintang}
                  </p>
                  <p className="text-slate-500 dark:text-slate-400">
                    Rujukan Khadam: {singleKhadam.transliterasi} ({singleKhadam.rujukan})
                  </p>
                </div>
                <span
                  dir="rtl"
                  className="font-arabic text-xl text-slate-800 dark:text-lavender-200 shrink-0"
                >
                  {singleKhadam.khadam_arab}
                </span>
              </div>
            )}

            {singleBuruj ? (
              <div className="rounded-2xl bg-cream dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70 p-3.5 space-y-1 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-bold text-slate-800 dark:text-white">
                    Buruj {singleBuruj.info.buruj} · Tabiat {singleBuruj.info.tabiat}
                  </p>
                  <span dir="rtl" className="font-arabic text-base text-slate-700 dark:text-lavender-200">
                    {singleBuruj.info.arab}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  Anggaran nilai Abjad nama &ldquo;{single.name}&rdquo;: {singleAbjad.jumlah} (tanpa nama ibu — guna modul penuh untuk kiraan lengkap).
                </p>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {singleBuruj.info.huraian}
                </p>
              </div>
            ) : (
              <div className="rounded-2xl bg-cream dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70 p-3.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Untuk kiraan Buruj &amp; Tabiat penuh mengikut kaedah Abjad Hijaiyah, masukkan nama anda (sebaiknya tulisan Jawi/Arab) bersama nama ibu di dalam modul <strong>Pati Rahsia</strong>.
              </div>
            )}

            {singleKetika.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-bold text-slate-800 dark:text-white">
                  3 Waktu Awal Ketika Bintang Tujuh ({singleWeton?.hari})
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {singleKetika.slice(0, 3).map((item) => (
                    <div
                      key={item.jamKe}
                      className="rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70 p-3 text-xs space-y-0.5"
                    >
                      <p className="text-[10px] font-semibold text-slate-400 tabular-nums">
                        {item.masa}
                      </p>
                      <p className="font-bold text-slate-800 dark:text-white">
                        {item.nama} <span dir="rtl" className="font-arabic text-sm font-normal">({item.arab})</span>
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                        {item.sifat}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Panduan: Utamakan adab berdoa, niat yang baik dan ikhtiar yang diredhai. Rujukan klasik Pati Rahsia bersifat warisan bacaan dan sejarah.
            </p>

            <button
              type="button"
              onClick={() => onOpenModule('pati')}
              className="w-full min-h-[42px] rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
            >
              Buka Modul Pati Rahsia Penuh
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </section>

      {/* Accordion 5: Zodiak (Cina, Barat & Hibrid/Cusp) */}
      <section className="glass-card rounded-3xl overflow-hidden shadow-sm">
        <button
          type="button"
          onClick={() => toggleSection('zodiak')}
          aria-expanded={openSections.zodiak}
          className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-rose-100 dark:bg-rose-950/70 text-rose-600 dark:text-rose-300 flex items-center justify-center shrink-0">
              <Star className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                  Zodiak (Cina, Barat &amp; Hibrid)
                </h2>
                {singleZodiac.cusp && (
                  <span className="px-2 py-0.5 rounded-full bg-lavender-100 dark:bg-violet-950/70 text-lavender-600 dark:text-violet-300 text-[10px] font-bold">
                    Hibrid / Cusp
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                {singleZodiac.barat.nama}
                {singleZodiac.cusp ? ` · ${singleZodiac.cusp.label_pendek}` : ''}
                {` · ${singleZodiac.cina.entry.nama} (${singleZodiac.cina.elemenTahun})`}
              </p>
            </div>
          </div>
          {openSections.zodiak ? (
            <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
          )}
        </button>

        {openSections.zodiak && (
          <div className="px-5 pb-5 pt-3 space-y-3.5 border-t border-slate-200/60 dark:border-slate-700/60">
            {/* Penukar Sistem Zodiak */}
            <div className="flex p-1 rounded-2xl bg-slate-100/90 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-700/70">
              <button
                type="button"
                onClick={() => setZodiacTabChoice('barat')}
                className={`flex-1 min-h-[38px] rounded-xl text-xs font-bold transition-all ${
                  effectiveZodiacTab === 'barat'
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                Barat Biasa
              </button>
              {singleZodiac.cusp && (
                <button
                  type="button"
                  onClick={() => setZodiacTabChoice('cusp')}
                  className={`flex-1 min-h-[38px] rounded-xl text-xs font-bold transition-all ${
                    effectiveZodiacTab === 'cusp'
                      ? 'bg-white dark:bg-slate-800 text-lavender-600 dark:text-lavender-300 shadow-xs'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  Hibrid / Cusp
                </button>
              )}
              <button
                type="button"
                onClick={() => setZodiacTabChoice('cina')}
                className={`flex-1 min-h-[38px] rounded-xl text-xs font-bold transition-all ${
                  effectiveZodiacTab === 'cina'
                    ? 'bg-white dark:bg-slate-800 text-rose-600 dark:text-rose-300 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                Zodiak Cina
              </button>
            </div>

            {!singleZodiac.cusp && (
              <p className="text-[11px] text-slate-500 dark:text-slate-400 px-1">
                Tarikh lahir ini berada di luar julat peralihan ±3 hari sempadan zodiak Barat (bukan Hibrid/Cusp). Anda boleh menyemak kesemua 12 profil Cusp di dalam modul Zodiak penuh.
              </p>
            )}

            <ZodiacDetailPanel
              entry={activeZodiacEntry}
              extraMeta={activeZodiacMeta}
              compact
            />

            <button
              type="button"
              onClick={() => onOpenModule('zodiak')}
              className="w-full min-h-[42px] rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200/70 dark:border-rose-800/50 text-xs font-bold text-rose-600 dark:text-rose-300 flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
            >
              Buka Modul Zodiak Penuh (36 Profil &amp; Cusp)
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </section>

      {actionRow}
    </div>
  );
}
