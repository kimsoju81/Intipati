import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  Flame,
  Globe,
  HeartHandshake,
  Home as HomeIcon,
  Info,
  Moon,
  Palette,
  ScrollText,
  Share2,
  ShieldAlert,
  SlidersHorizontal,
  Sparkles,
  Sun,
} from 'lucide-react';
import {
  EVENT_TYPE_OPTIONS,
  evaluatePeristiwa,
  type EventType,
  type HijriOffset,
  type HijriStatusCode,
  type KetikaRating,
  type OverallStatusLevel,
} from '../utils/peristiwa';
import type { AppView } from './SideDrawer';

interface PeristiwaResultViewProps {
  eventDate: string;
  eventType: EventType;
  hijriOffset: HijriOffset;
  onChangeEventDate: (iso: string) => void;
  onChangeEventType: (t: EventType) => void;
  onChangeHijriOffset: (offset: HijriOffset) => void;
  onEditDates: () => void;
  onSaveResult: () => void;
  onShareSummary: () => void;
  onOpenModule: (view: AppView) => void;
}

type AccordionKey = 'ringkasan' | 'pati' | 'primbon' | 'fengshui' | 'tahun';

const OVERALL_STYLES: Record<
  OverallStatusLevel,
  { badge: string; box: string; iconColor: string }
> = {
  sangat_baik: {
    badge:
      'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-200 border border-emerald-200/80 dark:border-emerald-800/60',
    box: 'bg-emerald-50/75 dark:bg-emerald-950/30 border-emerald-200/80 dark:border-emerald-800/50',
    iconColor: 'text-emerald-600 dark:text-emerald-300',
  },
  sederhana: {
    badge:
      'bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-200 border border-amber-200/80 dark:border-amber-800/60',
    box: 'bg-amber-50/75 dark:bg-amber-950/30 border-amber-200/80 dark:border-amber-800/50',
    iconColor: 'text-amber-600 dark:text-amber-300',
  },
  kurang_sesuai: {
    badge:
      'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-200 border border-rose-200/80 dark:border-rose-800/60',
    box: 'bg-rose-50/75 dark:bg-rose-950/30 border-rose-200/80 dark:border-rose-800/50',
    iconColor: 'text-rose-600 dark:text-rose-300',
  },
};

const HIJRI_STATUS_BADGE: Record<HijriStatusCode, string> = {
  bercahaya:
    'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-200',
  saasah: 'bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-200',
  kelam: 'bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200',
  batil: 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-200',
};

const KETIKA_BADGE: Record<KetikaRating, string> = {
  baik: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-200',
  sederhana:
    'bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-200',
  nahas: 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-200',
};

const KETIKA_ROW_BG: Record<KetikaRating, string> = {
  baik: 'bg-emerald-50/55 dark:bg-emerald-950/20 border-emerald-200/60 dark:border-emerald-900/40',
  sederhana:
    'bg-white/80 dark:bg-slate-900/40 border-slate-200/70 dark:border-slate-700/60',
  nahas:
    'bg-rose-50/55 dark:bg-rose-950/20 border-rose-200/60 dark:border-rose-900/40',
};

export function PeristiwaResultView({
  eventDate,
  eventType,
  hijriOffset,
  onChangeEventDate,
  onChangeEventType,
  onChangeHijriOffset,
  onEditDates,
  onSaveResult,
  onShareSummary,
  onOpenModule,
}: PeristiwaResultViewProps) {
  const [openCards, setOpenCards] = useState<Record<AccordionKey, boolean>>({
    ringkasan: true,
    pati: true,
    primbon: false,
    fengshui: false,
    tahun: false,
  });
  const [ketikaTab, setKetikaTab] = useState<'siang' | 'malam'>('siang');
  const [yearTab, setYearTab] = useState<'ini' | 'hadapan'>('ini');
  const [showQuickControls, setShowQuickControls] = useState(false);

  const toggleCard = (key: AccordionKey) => {
    setOpenCards((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const data = useMemo(
    () => evaluatePeristiwa(eventDate, eventType, hijriOffset),
    [eventDate, eventType, hijriOffset],
  );

  const overallStyle = OVERALL_STYLES[data.statusKeseluruhan.level];
  const activeKetikaList =
    ketikaTab === 'siang' ? data.patiRahsia.ketika.siang : data.patiRahsia.ketika.malam;
  const activeYearData =
    yearTab === 'ini' ? data.ramalanTahun.tahunIni : data.ramalanTahun.tahunHadapan;

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Kad Kepala Tarikh Bersepadu (Masihi + Hijri Malaysia + Weton Jawa) */}
      <section className="glass-card rounded-3xl p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-lavender-100 dark:bg-violet-950/70 text-lavender-700 dark:text-violet-300 text-[11px] font-bold">
                {data.eventOption.shortLabel}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${overallStyle.badge}`}
              >
                {data.statusKeseluruhan.label}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight pt-1">
              {data.tarikhMasihiPenuh}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setShowQuickControls((v) => !v)}
            aria-expanded={showQuickControls}
            aria-label="Laras tarikh atau falak"
            className="min-h-[40px] px-3 rounded-2xl bg-white/85 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 shrink-0 hover:bg-white dark:hover:bg-slate-800 transition-colors"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-lavender-500" />
            <span className="hidden sm:inline">Laras</span>
          </button>
        </div>

        {/* 3 Metrik Tarikh Utama: Masihi | Hijri Malaysia | Pasaran Jawa */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div className="rounded-2xl bg-lavender-50/75 dark:bg-violet-950/30 border border-lavender-200/70 dark:border-violet-800/40 p-3.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-lavender-600 dark:text-lavender-300">
              Tarikh Hijri (Malaysia)
            </p>
            <p className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white mt-0.5 tabular-nums">
              {data.hijri.formatted}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              {data.hijri.offsetDays === 0
                ? 'Piawaian Falak Malaysia'
                : `Pelarasan Falak ${data.hijri.offsetDays > 0 ? '+1' : '-1'} hari`}
            </p>
          </div>

          <div className="rounded-2xl bg-sage-50/80 dark:bg-emerald-950/25 border border-sage-200/70 dark:border-emerald-800/40 p-3.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-sage-700 dark:text-emerald-300">
              Hari &amp; Pasaran Jawa
            </p>
            <p className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
              {data.weton.hari} {data.weton.pasaran}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
              Neptu {data.weton.neptuJumlah} ({data.weton.neptuHari} + {data.weton.neptuPasaran})
            </p>
          </div>

          <div className="rounded-2xl bg-peach-50/80 dark:bg-orange-950/25 border border-peach-200/70 dark:border-orange-800/40 p-3.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-peach-600 dark:text-orange-300">
              Tiang Hari Cina
            </p>
            <p className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
              {data.fengshui.haiwanHari.simbol} {data.fengshui.haiwanHari.nama} ·{' '}
              {data.fengshui.elemenHari}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Polariti {data.fengshui.polaritiHari} · Arah {data.fengshui.arahTuah}
            </p>
          </div>
        </div>

        {/* Pelarasan Falak (±1 hari) sentiasa mudah dicapai */}
        <div className="rounded-2xl bg-cream/90 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70 px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="min-w-0">
            <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
              Pelarasan Falak (±1 hari)
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {data.hijri.sourceNote}
            </p>
          </div>
          <div
            role="group"
            aria-label="Pelarasan Falak Hijri"
            className="inline-flex items-center p-1 rounded-full bg-slate-200/75 dark:bg-slate-800 self-start sm:self-auto shrink-0"
          >
            {([-1, 0, 1] as HijriOffset[]).map((val) => {
              const active = hijriOffset === val;
              const label =
                val === -1 ? '-1 hari' : val === 0 ? 'Piawaian' : '+1 hari';
              return (
                <button
                  key={val}
                  type="button"
                  onClick={() => onChangeHijriOffset(val)}
                  className={`min-h-[34px] px-3 rounded-full text-[11px] font-bold whitespace-nowrap transition-all ${
                    active
                      ? 'bg-white dark:bg-slate-900 text-lavender-600 dark:text-lavender-300 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Panel Tukar Tarikh & Jenis Peristiwa Pantas */}
        {showQuickControls && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 border-t border-slate-200/60 dark:border-slate-700/60">
            <div className="space-y-1">
              <label
                htmlFor="peristiwa-quick-date"
                className="text-[11px] font-bold text-slate-600 dark:text-slate-300"
              >
                Tukar Tarikh Pilihan
              </label>
              <input
                id="peristiwa-quick-date"
                type="date"
                value={eventDate}
                onChange={(e) => {
                  if (e.target.value) onChangeEventDate(e.target.value);
                }}
                className="w-full min-h-[44px] rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-lavender-400 dark:[color-scheme:dark]"
              />
            </div>
            <div className="space-y-1">
              <label
                htmlFor="peristiwa-quick-type"
                className="text-[11px] font-bold text-slate-600 dark:text-slate-300"
              >
                Jenis Peristiwa / Hajat
              </label>
              <select
                id="peristiwa-quick-type"
                value={eventType}
                onChange={(e) => onChangeEventType(e.target.value as EventType)}
                className="w-full min-h-[44px] rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-lavender-400"
              >
                {EVENT_TYPE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </section>

      {/* Akordion 1: Kad Ringkasan Pantas (Status Tarikh) */}
      <section className="glass-card rounded-3xl overflow-hidden shadow-sm">
        <button
          type="button"
          onClick={() => toggleCard('ringkasan')}
          aria-expanded={openCards.ringkasan}
          className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-lavender-100 dark:bg-violet-950/70 text-lavender-600 dark:text-violet-300 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Ringkasan Pantas (Status Tarikh)
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Majlis, musafir, berniaga &amp; warna pakaian disyorkan
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold hidden sm:inline-block ${overallStyle.badge}`}
            >
              {data.statusKeseluruhan.label}
            </span>
            {openCards.ringkasan ? (
              <ChevronUp className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            )}
          </div>
        </button>

        {openCards.ringkasan && (
          <div className="px-5 pb-5 pt-2 space-y-3.5 border-t border-slate-200/60 dark:border-slate-700/60 text-xs">
            <div className={`rounded-2xl border p-3.5 space-y-1 ${overallStyle.box}`}>
              <p className={`text-xs font-extrabold ${overallStyle.iconColor}`}>
                Status Keseluruhan: {data.statusKeseluruhan.label}
              </p>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                {data.statusKeseluruhan.ringkasan}
              </p>
            </div>

            {/* 3 Ringkasan 1 Baris */}
            <div className="space-y-2">
              <div className="rounded-2xl bg-white/80 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-700/60 p-3 flex items-start gap-2.5">
                <HeartHandshake className="w-4 h-4 text-lavender-500 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-slate-800 dark:text-slate-100">
                    Kesesuaian Majlis &amp; Akad
                  </p>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed mt-0.5">
                    {data.ringkasanPantas.majlis}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-white/80 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-700/60 p-3 flex items-start gap-2.5">
                <Compass className="w-4 h-4 text-sage-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-slate-800 dark:text-slate-100">
                    Kesesuaian Musafir
                  </p>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed mt-0.5">
                    {data.ringkasanPantas.musafir}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-white/80 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-700/60 p-3 flex items-start gap-2.5">
                <Briefcase className="w-4 h-4 text-peach-600 dark:text-orange-300 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-slate-800 dark:text-slate-100">
                    Kesesuaian Berniaga &amp; Pindah Rumah
                  </p>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed mt-0.5">
                    {data.ringkasanPantas.berniagaPindah}
                  </p>
                </div>
              </div>
            </div>

            {/* Warna Pakaian Disyorkan */}
            <div className="rounded-2xl bg-cream dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/60 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                  <Palette className="w-3.5 h-3.5 text-lavender-500" />
                  Warna Pakaian Disyorkan ({data.hariMelayu})
                </p>
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Asas Tarikh {data.ringkasanPantas.warnaPakaian.asasTarikh} ·{' '}
                  {data.ringkasanPantas.warnaPakaian.elemenTarikh}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {data.ringkasanPantas.warnaPakaian.warnaCadangan.map((w) => (
                  <div
                    key={w.nama}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700"
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full ring-1 ring-slate-300 dark:ring-slate-600 shrink-0"
                      style={{ backgroundColor: w.hex }}
                    />
                    <span className="text-[11px] font-bold text-slate-700 dark:text-slate-200">
                      {w.nama}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                <strong>Tema {data.ringkasanPantas.warnaPakaian.harian.tema}:</strong>{' '}
                {data.ringkasanPantas.warnaPakaian.harian.panduan}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Akordion 2: Kitab Pati Rahsia (Tarikh, Waktu & Ramalan Duniawi) */}
      <section className="glass-card rounded-3xl overflow-hidden shadow-sm">
        <button
          type="button"
          onClick={() => toggleCard('pati')}
          aria-expanded={openCards.pati}
          className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
              <ScrollText className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Kitab Pati Rahsia (Tarikh, Waktu &amp; Doa)
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                {data.patiRahsia.statusHijri.label} · Rijalul Ghaib ({data.patiRahsia.rijalulGhaib.arah})
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                HIJRI_STATUS_BADGE[data.patiRahsia.statusHijri.status]
              }`}
            >
              {data.hijri.day} {data.hijri.monthName}
            </span>
            {openCards.pati ? (
              <ChevronUp className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            )}
          </div>
        </button>

        {openCards.pati && (
          <div className="px-5 pb-5 pt-2 space-y-4 border-t border-slate-200/60 dark:border-slate-700/60 text-xs">
            {/* 2A: Status Hari Hijriah */}
            <div className="rounded-2xl bg-white/80 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-700/60 p-3.5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-bold text-slate-900 dark:text-white">
                  Status Hari Hijriah ({data.hijri.formatted})
                </p>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                    HIJRI_STATUS_BADGE[data.patiRahsia.statusHijri.status]
                  }`}
                >
                  {data.patiRahsia.statusHijri.label}
                </span>
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {data.patiRahsia.statusHijri.huraian}
              </p>
              {data.patiRahsia.statusHijri.bulanEntry.perluSemakan &&
                data.patiRahsia.statusHijri.bulanEntry.notaSemakan && (
                  <p className="text-[11px] text-amber-700 dark:text-amber-300 flex items-start gap-1.5 pt-1">
                    <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>
                      {data.patiRahsia.statusHijri.bulanEntry.notaSemakan}
                    </span>
                  </p>
                )}
            </div>

            {/* 2B: Jadual Ketika Bintang Tujuh (12 Jam Siang & 12 Jam Malam) */}
            <div className="space-y-2.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-lavender-500" />
                    Jadual Ketika Bintang Tujuh ({data.hariMelayu})
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Kitab Pati Rahsia (ms. 128–136) · Beri selang 12 minit ketika bertukar jam.
                  </p>
                </div>
                <div
                  role="tablist"
                  aria-label="Pilih waktu Siang atau Malam"
                  className="inline-flex p-1 rounded-full bg-slate-200/75 dark:bg-slate-800 self-start shrink-0"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={ketikaTab === 'siang'}
                    onClick={() => setKetikaTab('siang')}
                    className={`min-h-[34px] px-3 rounded-full text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap transition-all ${
                      ketikaTab === 'siang'
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    <Sun className="w-3 h-3 text-amber-500" />
                    Siang (12 Jam)
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={ketikaTab === 'malam'}
                    onClick={() => setKetikaTab('malam')}
                    className={`min-h-[34px] px-3 rounded-full text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap transition-all ${
                      ketikaTab === 'malam'
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    <Moon className="w-3 h-3 text-lavender-500" />
                    Malam (12 Jam)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeKetikaList.map((slot) => (
                  <div
                    key={`${ketikaTab}-${slot.jamKe}`}
                    className={`rounded-2xl border p-3 space-y-1.5 ${KETIKA_ROW_BG[slot.rating]}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-extrabold text-slate-800 dark:text-slate-100 tabular-nums">
                        {slot.masa}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap ${
                          KETIKA_BADGE[slot.rating]
                        }`}
                      >
                        {slot.labelStatus}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-bold text-slate-900 dark:text-white">
                        {slot.planet}{' '}
                        <span
                          dir="rtl"
                          lang="ar"
                          className="font-arabic text-sm font-normal text-slate-500 dark:text-slate-400 mr-1"
                        >
                          ({slot.arab})
                        </span>
                      </p>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400">
                        Jam ke-{slot.jamKe}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      {slot.huraian}
                    </p>
                    <div className="flex flex-wrap gap-1 pt-0.5">
                      {slot.sesuaiUntuk.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-full bg-white/80 dark:bg-slate-800/80 text-[10px] font-semibold text-slate-600 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 2C: Posisi Rijalul Ghaib + Mini Kompas SVG */}
            <div className="rounded-2xl bg-lavender-50/70 dark:bg-violet-950/25 border border-lavender-200/70 dark:border-violet-800/40 p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div
                className="w-20 h-20 rounded-full bg-white dark:bg-slate-900 border border-lavender-200 dark:border-violet-800 flex items-center justify-center shrink-0 relative mx-auto sm:mx-0"
                aria-label={`Kompas Rijalul Ghaib menghala ${data.patiRahsia.rijalulGhaib.arah}`}
              >
                <span className="absolute top-1 text-[9px] font-extrabold text-lavender-600 dark:text-lavender-300">
                  U
                </span>
                <span className="absolute bottom-1 text-[9px] font-bold text-slate-400">
                  S
                </span>
                <span className="absolute right-1.5 text-[9px] font-bold text-slate-400">
                  T
                </span>
                <span className="absolute left-1.5 text-[9px] font-bold text-slate-400">
                  B
                </span>
                <svg
                  viewBox="0 0 40 40"
                  className="w-11 h-11 transition-transform duration-300"
                  style={{
                    transform: `rotate(${data.patiRahsia.rijalulGhaib.sudutDarjah}deg)`,
                  }}
                >
                  <polygon points="20,4 25,20 20,17 15,20" fill="#7C3AED" />
                  <polygon points="20,36 24,20 20,23 16,20" fill="#CBD5E1" />
                  <circle cx="20" cy="20" r="2.5" fill="#4C1D95" />
                </svg>
              </div>
              <div className="space-y-1.5 min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-extrabold text-slate-900 dark:text-white">
                    Posisi Rijalul Ghaib: {data.patiRahsia.rijalulGhaib.arah}
                  </p>
                  <span
                    dir="rtl"
                    lang="ar"
                    className="font-arabic text-sm text-lavender-700 dark:text-lavender-300"
                  >
                    {data.patiRahsia.rijalulGhaib.arahArab}
                  </span>
                </div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {data.patiRahsia.rijalulGhaib.panduanMusafir}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  <strong>Adab:</strong> {data.patiRahsia.rijalulGhaib.adab} ·{' '}
                  <em>{data.patiRahsia.rijalulGhaib.rujukan}</em>
                </p>
              </div>
            </div>

            {/* 2D: Doa & Pantang Larang Mengikut Peristiwa */}
            <div className="space-y-2.5">
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                Doa &amp; Amalan Disyorkan ({data.eventOption.shortLabel})
              </p>
              <div className="space-y-2.5">
                {data.patiRahsia.doaDanPantang.prayers.map((prayer) => (
                  <div
                    key={prayer.id}
                    className="rounded-2xl bg-cream dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/60 p-3.5 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <p className="font-bold text-slate-900 dark:text-white">
                        {prayer.tajuk}
                      </p>
                      <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                        {prayer.rujukan}
                      </span>
                    </div>
                    <p
                      dir="rtl"
                      lang="ar"
                      className="font-arabic text-lg sm:text-xl leading-loose text-right text-slate-900 dark:text-amber-100 bg-white/80 dark:bg-slate-950/60 rounded-xl px-3.5 py-2.5 border border-slate-200/60 dark:border-slate-800"
                    >
                      {prayer.teksArab}
                    </p>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      <strong>Maksud:</strong> {prayer.terjemahan}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      <strong>Panduan:</strong> {prayer.panduan}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/70 dark:border-amber-800/50 p-3.5 space-y-1.5">
                <p className="text-xs font-bold text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  Adab &amp; Pantang Larang ({data.eventOption.shortLabel})
                </p>
                <ul className="space-y-1 text-slate-700 dark:text-slate-300 list-disc pl-4">
                  {data.patiRahsia.doaDanPantang.pantangLarang.map((item) => (
                    <li key={item} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Rujukan khazanah klasik Kitab Pati Rahsia — utamakan tawakal, ikhtiar &amp; syarak.
              </p>
              <button
                type="button"
                onClick={() => onOpenModule('pati')}
                className="inline-flex items-center gap-1 text-xs font-bold text-lavender-600 dark:text-lavender-300 hover:underline shrink-0"
              >
                Buka Pati Rahsia
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Akordion 3: Primbon Nusantara (Hari Baik & Pantang) */}
      <section className="glass-card rounded-3xl overflow-hidden shadow-sm">
        <button
          type="button"
          onClick={() => toggleCard('primbon')}
          aria-expanded={openCards.primbon}
          className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-sage-100 dark:bg-emerald-950/70 text-sage-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
              <CalendarDays className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Primbon Nusantara (Hari Baik &amp; Pantang)
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                {data.primbon.weton.hari} {data.primbon.weton.pasaran} · Neptu{' '}
                {data.primbon.weton.neptuJumlah}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="px-2.5 py-1 rounded-full bg-sage-100 dark:bg-emerald-950/70 text-sage-700 dark:text-emerald-300 text-xs font-extrabold tabular-nums">
              Neptu {data.primbon.weton.neptuJumlah}
            </span>
            {openCards.primbon ? (
              <ChevronUp className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            )}
          </div>
        </button>

        {openCards.primbon && (
          <div className="px-5 pb-5 pt-2 space-y-3.5 border-t border-slate-200/60 dark:border-slate-700/60 text-xs">
            <div className="rounded-2xl bg-sage-50/75 dark:bg-emerald-950/25 border border-sage-200/70 dark:border-emerald-800/40 p-3.5 space-y-1">
              <p className="font-bold text-slate-900 dark:text-white">
                {data.primbon.weton.hari} {data.primbon.weton.pasaran} ·{' '}
                {data.primbon.weton.palintangan.lintang} (
                {data.primbon.weton.palintangan.lambang})
              </p>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                {data.primbon.watakHari}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                {
                  title: 'Majlis / Akad Nikah',
                  icon: HeartHandshake,
                  res: data.primbon.majlisAkad,
                },
                {
                  title: 'Pindah Rumah',
                  icon: HomeIcon,
                  res: data.primbon.pindahRumah,
                },
                {
                  title: 'Mula Berniaga / Kontrak',
                  icon: Briefcase,
                  res: data.primbon.berniaga,
                },
                {
                  title: 'Musafir / Perjalanan',
                  icon: Compass,
                  res: data.primbon.musafir,
                },
              ].map(({ title, icon: Icon, res }) => (
                <div
                  key={title}
                  className={`rounded-2xl border p-3.5 space-y-1.5 ${
                    res.sesuai
                      ? 'bg-emerald-50/55 dark:bg-emerald-950/20 border-emerald-200/70 dark:border-emerald-800/50'
                      : 'bg-amber-50/55 dark:bg-amber-950/20 border-amber-200/70 dark:border-amber-800/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <Icon className="w-3.5 h-3.5 text-slate-600 dark:text-slate-300" />
                      {title}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                        res.sesuai
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/70 dark:text-emerald-200'
                          : 'bg-amber-100 text-amber-900 dark:bg-amber-900/70 dark:text-amber-200'
                      }`}
                    >
                      {res.sesuai ? (
                        <>
                          <CheckCircle2 className="w-3 h-3" /> Sesuai
                        </>
                      ) : (
                        <>
                          <AlertTriangle className="w-3 h-3" /> Berhati-hati
                        </>
                      )}
                    </span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    {res.catatan}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-cream dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/60 p-3.5 space-y-1.5">
              <p className="font-bold text-slate-900 dark:text-white">
                Catatan Pantang Larang Hari ({data.primbon.weton.hari}{' '}
                {data.primbon.weton.pasaran})
              </p>
              <ul className="space-y-1 text-slate-700 dark:text-slate-300 list-disc pl-4">
                {data.primbon.pantangHari.map((p) => (
                  <li key={p} className="leading-relaxed">
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => onOpenModule('primbon')}
                className="inline-flex items-center gap-1 text-xs font-bold text-sage-700 dark:text-emerald-300 hover:underline"
              >
                Buka Modul Primbon
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Akordion 4: Fengshui & Zodiak Cina (Harian & Tahunan) */}
      <section className="glass-card rounded-3xl overflow-hidden shadow-sm">
        <button
          type="button"
          onClick={() => toggleCard('fengshui')}
          aria-expanded={openCards.fengshui}
          className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-peach-100 dark:bg-orange-950/70 text-peach-600 dark:text-orange-300 flex items-center justify-center shrink-0">
              <Flame className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Fengshui &amp; Zodiak Cina (Harian &amp; Tahunan)
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Hari {data.fengshui.haiwanHari.nama} ({data.fengshui.elemenHari}) · Arah{' '}
                {data.fengshui.arahTuah}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="px-2.5 py-1 rounded-full bg-peach-100 dark:bg-orange-950/70 text-peach-700 dark:text-orange-200 text-xs font-bold">
              {data.fengshui.haiwanHari.simbol} {data.fengshui.haiwanHari.nama}
            </span>
            {openCards.fengshui ? (
              <ChevronUp className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            )}
          </div>
        </button>

        {openCards.fengshui && (
          <div className="px-5 pb-5 pt-2 space-y-3.5 border-t border-slate-200/60 dark:border-slate-700/60 text-xs">
            {/* Tiang Hari */}
            <div className="rounded-2xl bg-peach-50/70 dark:bg-orange-950/25 border border-peach-200/70 dark:border-orange-800/40 p-3.5 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {data.fengshui.haiwanHari.simbol} Hari {data.fengshui.haiwanHari.nama} ·
                  Elemen {data.fengshui.elemenHari} ({data.fengshui.polaritiHari})
                </p>
                <span className="text-[11px] font-bold text-peach-700 dark:text-orange-300">
                  Arah Tuah: {data.fengshui.arahTuah}
                </span>
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                {data.fengshui.tipRingkas}
              </p>
            </div>

            {/* Tahun Semasa & Tahun Hadapan */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="rounded-2xl bg-white/80 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-700/60 p-3.5 space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Zodiak Cina Tahun Semasa ({data.ramalanTahun.tahunIni.year})
                </p>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {data.fengshui.tahunSemasa.entry.simbol}{' '}
                  {data.fengshui.tahunSemasa.entry.nama} ·{' '}
                  {data.fengshui.tahunSemasa.elemenTahun}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  Polariti {data.fengshui.tahunSemasa.yinYang} · Tahun Lunar{' '}
                  {data.fengshui.tahunSemasa.tahunCina}
                </p>
              </div>
              <div className="rounded-2xl bg-white/80 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-700/60 p-3.5 space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Zodiak Cina Tahun Hadapan ({data.ramalanTahun.tahunHadapan.year})
                </p>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {data.fengshui.tahunHadapan.entry.simbol}{' '}
                  {data.fengshui.tahunHadapan.entry.nama} ·{' '}
                  {data.fengshui.tahunHadapan.elemenTahun}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  Polariti {data.fengshui.tahunHadapan.yinYang} · Elemen Harmoni:{' '}
                  {data.fengshui.elemenHarmoni}
                </p>
              </div>
            </div>

            {/* Warna Tuah & Haiwan Serasi vs Clash */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="rounded-2xl bg-cream dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/60 p-3.5 space-y-2">
                <p className="font-bold text-slate-900 dark:text-white">
                  Warna Tuah Fengshui Hari Ini
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {data.fengshui.warnaTuah.map((w) => (
                    <span
                      key={w.nama}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200"
                    >
                      <span
                        className="w-3 h-3 rounded-full ring-1 ring-slate-300 dark:ring-slate-600"
                        style={{ backgroundColor: w.hex }}
                      />
                      {w.nama}
                    </span>
                  ))}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Elemen Harmoni: <strong>{data.fengshui.elemenHarmoni}</strong>
                </p>
              </div>

              <div className="rounded-2xl bg-cream dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/60 p-3.5 space-y-2">
                <p className="font-bold text-slate-900 dark:text-white">
                  Haiwan Serasi vs Berkonflik (Clash)
                </p>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-300">
                      Serasi:
                    </span>
                    {data.fengshui.haiwanSerasi.map((h) => (
                      <span
                        key={h}
                        className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-200 text-[11px] font-bold"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-bold uppercase text-rose-700 dark:text-rose-300">
                      Clash:
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-200 text-[11px] font-bold">
                      {data.fengshui.haiwanClash.simbol} {data.fengshui.haiwanClash.nama}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      (elak keputusan terburu-buru)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => onOpenModule('zodiak')}
                className="inline-flex items-center gap-1 text-xs font-bold text-peach-600 dark:text-orange-300 hover:underline"
              >
                Buka Modul Zodiak
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Akordion 5: Ramalan Tahun Ini & Tahun Hadapan (Kehidupan Duniawi) */}
      <section className="glass-card rounded-3xl overflow-hidden shadow-sm">
        <button
          type="button"
          onClick={() => toggleCard('tahun')}
          aria-expanded={openCards.tahun}
          className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-300 flex items-center justify-center shrink-0">
              <Globe className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Ramalan Tahun Ini &amp; Tahun Hadapan (Duniawi)
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate tabular-nums">
                Tinjauan {data.ramalanTahun.tahunIni.year} &amp;{' '}
                {data.ramalanTahun.tahunHadapan.year} · Pati Rahsia, Metafizik &amp; Zodiak Cina
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="px-2.5 py-1 rounded-full bg-indigo-100 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 text-xs font-extrabold tabular-nums">
              {data.ramalanTahun.tahunIni.year}–{data.ramalanTahun.tahunHadapan.year}
            </span>
            {openCards.tahun ? (
              <ChevronUp className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            )}
          </div>
        </button>

        {openCards.tahun && (
          <div className="px-5 pb-5 pt-2 space-y-4 border-t border-slate-200/60 dark:border-slate-700/60 text-xs">
            {/* Sub-Tab Tahun Ini | Tahun Hadapan */}
            <div
              role="tablist"
              aria-label="Pilih tahun ramalan duniawi"
              className="grid grid-cols-2 p-1 rounded-full bg-slate-200/75 dark:bg-slate-800 max-w-xs"
            >
              <button
                type="button"
                role="tab"
                aria-selected={yearTab === 'ini'}
                onClick={() => setYearTab('ini')}
                className={`min-h-[38px] rounded-full text-xs font-bold whitespace-nowrap tabular-nums transition-all ${
                  yearTab === 'ini'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                Tahun Ini ({data.ramalanTahun.tahunIni.year})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={yearTab === 'hadapan'}
                onClick={() => setYearTab('hadapan')}
                className={`min-h-[38px] rounded-full text-xs font-bold whitespace-nowrap tabular-nums transition-all ${
                  yearTab === 'hadapan'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                Tahun Hadapan ({data.ramalanTahun.tahunHadapan.year})
              </button>
            </div>

            {/* 5A: Pati Rahsia (Al-Hakim Danial) */}
            <div className="rounded-2xl bg-amber-50/65 dark:bg-amber-950/25 border border-amber-200/70 dark:border-amber-800/50 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                    Kitab Pati Rahsia · Kaedah Al-Hakim Danial ({activeYearData.year})
                  </p>
                  <p className="text-sm font-extrabold text-slate-900 dark:text-white mt-0.5">
                    Bintang {activeYearData.patiRahsia.forecast.bintang} · Buruj{' '}
                    {activeYearData.patiRahsia.forecast.buruj}
                  </p>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/70 text-amber-900 dark:text-amber-200 text-[11px] font-bold">
                  1 Muharam: {activeYearData.patiRahsia.forecast.hari}
                </span>
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                {activeYearData.patiRahsia.forecast.ringkasan}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="rounded-xl bg-white/80 dark:bg-slate-900/50 p-2.5">
                  <p className="text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400">
                    Ekonomi &amp; Perniagaan
                  </p>
                  <p className="text-slate-700 dark:text-slate-300 mt-0.5 leading-relaxed">
                    {activeYearData.patiRahsia.forecast.ekonomi}
                  </p>
                </div>
                <div className="rounded-xl bg-white/80 dark:bg-slate-900/50 p-2.5">
                  <p className="text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400">
                    Cuaca &amp; Tanaman
                  </p>
                  <p className="text-slate-700 dark:text-slate-300 mt-0.5 leading-relaxed">
                    {activeYearData.patiRahsia.forecast.cuaca_tanaman}
                  </p>
                </div>
                <div className="rounded-xl bg-white/80 dark:bg-slate-900/50 p-2.5">
                  <p className="text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400">
                    Kepimpinan &amp; Urusan Awam
                  </p>
                  <p className="text-slate-700 dark:text-slate-300 mt-0.5 leading-relaxed">
                    {activeYearData.patiRahsia.forecast.kepimpinan}
                  </p>
                </div>
                <div className="rounded-xl bg-white/80 dark:bg-slate-900/50 p-2.5">
                  <p className="text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400">
                    Kesejahteraan Masyarakat
                  </p>
                  <p className="text-slate-700 dark:text-slate-300 mt-0.5 leading-relaxed">
                    {activeYearData.patiRahsia.forecast.kesejahteraan}
                  </p>
                </div>
              </div>
              <p className="text-[11px] text-amber-800/80 dark:text-amber-200/80">
                {data.patiRahsia.penafian.ramalanDuniawi}
              </p>
            </div>

            {/* 5B: Metafizik Nombor Asas Tahun */}
            <div className="rounded-2xl bg-lavender-50/70 dark:bg-violet-950/25 border border-lavender-200/70 dark:border-violet-800/40 p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-extrabold text-slate-900 dark:text-white">
                  Metafizik Tahun {activeYearData.year}: {activeYearData.metafizik.tajuk}
                </p>
                <span className="px-2.5 py-0.5 rounded-full bg-lavender-100 dark:bg-violet-900/70 text-lavender-700 dark:text-violet-200 text-[11px] font-extrabold tabular-nums">
                  Asas {activeYearData.metafizik.nomborAsasTahun} ·{' '}
                  {activeYearData.metafizik.elemen}
                </span>
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                {activeYearData.metafizik.temaGlobal}
              </p>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                <strong>Panduan Praktikal:</strong> {activeYearData.metafizik.nasihatPraktikal}
              </p>
            </div>

            {/* 5C: Zodiak Cina Tahun Berkenaan */}
            <div className="rounded-2xl bg-sage-50/70 dark:bg-emerald-950/25 border border-sage-200/70 dark:border-emerald-800/40 p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-extrabold text-slate-900 dark:text-white">
                  Zodiak Cina {activeYearData.year}:{' '}
                  {activeYearData.zodiakCina.info.entry.simbol}{' '}
                  {activeYearData.zodiakCina.info.entry.nama} (
                  {activeYearData.zodiakCina.info.elemenTahun}{' '}
                  {activeYearData.zodiakCina.info.yinYang})
                </p>
                <span className="px-2.5 py-0.5 rounded-full bg-sage-100 dark:bg-emerald-900/70 text-sage-700 dark:text-emerald-200 text-[11px] font-bold">
                  {activeYearData.zodiakCina.ramalan.temaUtama}
                </span>
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                {activeYearData.zodiakCina.ramalan.kesihatanTenaga}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-0.5">
                <div className="rounded-xl bg-white/80 dark:bg-slate-900/50 p-2.5">
                  <p className="text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400">
                    Kerjaya &amp; Kewangan
                  </p>
                  <p className="text-slate-700 dark:text-slate-300 mt-0.5 leading-relaxed">
                    {activeYearData.zodiakCina.ramalan.kerjayaKewangan}
                  </p>
                </div>
                <div className="rounded-xl bg-white/80 dark:bg-slate-900/50 p-2.5">
                  <p className="text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400">
                    Nasihat Tahun {activeYearData.year}
                  </p>
                  <p className="text-slate-700 dark:text-slate-300 mt-0.5 leading-relaxed">
                    {activeYearData.zodiakCina.ramalan.nasihatTahunan}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Bar Tindakan Bawah */}
      <div className="no-print grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
        <button
          type="button"
          onClick={onEditDates}
          className="min-h-[48px] px-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span className="truncate">Ubah Tarikh</span>
        </button>
        <button
          type="button"
          onClick={onSaveResult}
          className="min-h-[48px] px-3 rounded-2xl bg-sage-100 dark:bg-emerald-950/60 border border-sage-200 dark:border-emerald-800/60 text-sage-700 dark:text-emerald-200 text-xs font-bold flex items-center justify-center gap-1.5 hover:opacity-95 transition-opacity"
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
    </div>
  );
}
