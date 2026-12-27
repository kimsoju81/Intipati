import React, { useMemo, useState } from 'react';
import {
  Briefcase,
  Heart,
  MessageCircle,
  ShieldAlert,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  evaluateZodiacCompatibility,
  parseIsoDate,
} from '../utils/zodiak';

interface ZodiacCompatibilityTabProps {
  defaultMaleDob?: string;
  defaultFemaleDob?: string;
}

const DEFAULT_MALE_DOB = '1997-09-27';
const DEFAULT_FEMALE_DOB = '1999-04-15';

function safeParseDate(iso: string, fallbackIso: string) {
  return parseIsoDate(iso) ?? parseIsoDate(fallbackIso)!;
}

function badgeClassForStatus(status: string): string {
  if (status === 'Sangat Serasi') {
    return 'bg-sage-100 text-sage-800 border-sage-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60';
  }
  if (status === 'Saling Melengkapi' || status === 'Harmoni') {
    return 'bg-lavender-100 text-lavender-800 border-lavender-200 dark:bg-lavender-950/50 dark:text-lavender-300 dark:border-lavender-800/60';
  }
  return 'bg-peach-100 text-peach-800 border-peach-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/60';
}

export const ZodiacCompatibilityTab: React.FC<ZodiacCompatibilityTabProps> = ({
  defaultMaleDob,
  defaultFemaleDob,
}) => {
  const [maleDob, setMaleDob] = useState(defaultMaleDob || DEFAULT_MALE_DOB);
  const [femaleDob, setFemaleDob] = useState(defaultFemaleDob || DEFAULT_FEMALE_DOB);

  const result = useMemo(() => {
    const m = safeParseDate(maleDob, DEFAULT_MALE_DOB);
    const f = safeParseDate(femaleDob, DEFAULT_FEMALE_DOB);
    return evaluateZodiacCompatibility(m, f);
  }, [maleDob, femaleDob]);

  const sections = [
    {
      title: 'Emosi & Komunikasi',
      icon: MessageCircle,
      accent: 'text-lavender-600 dark:text-lavender-300 bg-lavender-50 dark:bg-lavender-950/40',
      content: `${result.emosi} ${result.komunikasi}`,
    },
    {
      title: 'Gaya Hidup & Kerjaya',
      icon: Briefcase,
      accent: 'text-sage-700 dark:text-emerald-300 bg-sage-50 dark:bg-emerald-950/40',
      content: `${result.gaya_hidup} ${result.kerjaya}`,
    },
    {
      title: 'Keserasian Intim & Seksual',
      icon: Heart,
      accent: 'text-peach-700 dark:text-amber-300 bg-peach-50 dark:bg-amber-950/40',
      content: result.keserasian_intim,
    },
    {
      title: 'Potensi Konflik',
      icon: ShieldAlert,
      accent: 'text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40',
      content: result.potensi_konflik,
    },
    {
      title: 'Nasihat Keharmonian',
      icon: Sparkles,
      accent: 'text-lavender-700 dark:text-lavender-300 bg-lavender-50 dark:bg-lavender-950/40',
      content: result.nasihat_keharmonian,
    },
  ];

  return (
    <div className="space-y-4">
      <div className="glass-card rounded-3xl p-5 space-y-4 shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-lavender-100 text-lavender-700 dark:bg-lavender-950/60 dark:text-lavender-300">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Keserasian Jodoh Zodiak
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Gabungan analisis Zodiak Barat (termasuk Hibrid/Cusp ±3 hari) &amp; Zodiak Cina.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Tarikh Lahir Lelaki
            </span>
            <input
              type="date"
              value={maleDob}
              onChange={(e) => setMaleDob(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-900/70 px-3.5 py-2.5 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-lavender-400"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Tarikh Lahir Perempuan
            </span>
            <input
              type="date"
              value={femaleDob}
              onChange={(e) => setFemaleDob(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-900/70 px-3.5 py-2.5 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-lavender-400"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {[
            { label: 'Lelaki', profile: result.male },
            { label: 'Perempuan', profile: result.female },
          ].map(({ label, profile }) => (
            <div
              key={label}
              className="rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-cream/70 dark:bg-slate-800/50 p-3.5 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {label}
                </span>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {profile.barat.simbol} {profile.cina.entry.simbol}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <span className="inline-flex items-center rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-xs font-semibold text-slate-800 dark:text-slate-100">
                  {profile.barat.nama} ({profile.barat.elemen})
                </span>
                {profile.cusp && (
                  <span className="inline-flex items-center rounded-xl bg-peach-100 dark:bg-amber-950/50 border border-peach-200 dark:border-amber-800/60 px-2.5 py-1 text-xs font-semibold text-peach-800 dark:text-amber-300">
                    Cusp: {profile.cusp.nama}
                  </span>
                )}
                <span className="inline-flex items-center rounded-xl bg-sage-100 dark:bg-emerald-950/50 border border-sage-200 dark:border-emerald-800/60 px-2.5 py-1 text-xs font-semibold text-sage-800 dark:text-emerald-300">
                  {profile.cina.entry.nama} · {profile.cina.elemenTahun}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ringkasan Skor Keserasian */}
      <div className="glass-card rounded-3xl p-5 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Skor Keserasian Keseluruhan
            </p>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-4xl font-extrabold text-slate-900 dark:text-white">
                {result.skor}%
              </span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Harmoni Barat &amp; Cina
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <span
              className={`inline-flex items-center rounded-xl border px-3 py-1.5 text-xs font-semibold ${badgeClassForStatus(
                result.statusBarat,
              )}`}
            >
              Barat: {result.statusBarat}
            </span>
            <span
              className={`inline-flex items-center rounded-xl border px-3 py-1.5 text-xs font-semibold ${badgeClassForStatus(
                result.statusCina,
              )}`}
            >
              Cina: {result.statusCina}
            </span>
          </div>
        </div>

        <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-lavender-400 via-sage-400 to-peach-400 transition-all duration-500"
            style={{ width: `${result.skor}%` }}
          />
        </div>
      </div>

      {/* Kad Analisis Terperinci */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {sections.map((sec) => {
          const Icon = sec.icon;
          return (
            <div
              key={sec.title}
              className={`glass-card rounded-3xl p-4 sm:p-5 space-y-2.5 shadow-sm ${
                sec.title === 'Nasihat Keharmonian' ? 'md:col-span-2' : ''
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-2xl ${sec.accent}`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {sec.title}
                </h4>
              </div>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {sec.content}
              </p>
            </div>
          );
        })}
      </div>

      <p className="text-center text-[11px] text-slate-500 dark:text-slate-400 px-2">
        Nota: Analisis keserasian ini bertujuan sebagai panduan refleksi komunikasi dan persefahaman diri secara matang. Kejayaan hubungan bergantung kepada usaha, hormat-menghormati, dan doa bersama.
      </p>
    </div>
  );
};
