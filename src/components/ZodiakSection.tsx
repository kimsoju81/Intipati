import { useMemo, useState } from 'react';
import { Sparkles, Star } from 'lucide-react';
import type { BirthDateParts } from '../utils/metafizik';
import { ZODIAK_DATA, getFullZodiacProfile } from '../utils/zodiak';
import { ZodiacDetailPanel } from './ZodiacDetailPanel';
import { ZodiacCompatibilityTab } from './ZodiacCompatibilityTab';

type ZodiacSystemTab = 'barat' | 'cusp' | 'cina' | 'jodoh';

interface ZodiakSectionProps {
  birthParts: BirthDateParts;
  onChangeDob: (iso: string) => void;
}

export function ZodiakSection({ birthParts, onChangeDob }: ZodiakSectionProps) {
  const profile = useMemo(
    () =>
      getFullZodiacProfile(birthParts.day, birthParts.month, birthParts.year),
    [birthParts],
  );

  const [systemTab, setSystemTab] = useState<ZodiacSystemTab>(
    profile.cusp ? 'cusp' : 'barat',
  );
  const [browseId, setBrowseId] = useState<string | null>(null);

  const list =
    systemTab === 'cina'
      ? ZODIAK_DATA.zodiak_cina
      : systemTab === 'cusp'
      ? ZODIAK_DATA.zodiak_cusp
      : ZODIAK_DATA.zodiak_barat;

  const autoEntry =
    systemTab === 'cina'
      ? profile.cina.entry
      : systemTab === 'cusp'
      ? profile.cusp ?? ZODIAK_DATA.zodiak_cusp[0]
      : profile.barat;

  const activeEntry =
    (browseId ? list.find((item) => item.id === browseId) : null) ?? autoEntry;

  const extraMeta =
    systemTab === 'cina' && activeEntry.id === profile.cina.entry.id
      ? `Tahun Cina ${profile.cina.tahunCina} · Elemen ${profile.cina.elemenTahun} (${profile.cina.yinYang})${
          profile.cina.sebelumTbc ? ` · Sebelum TBC (${profile.cina.tarikhTbc})` : ''
        }`
      : systemTab === 'cusp' && profile.cusp && activeEntry.id === profile.cusp.id
      ? 'Tarikh lahir anda jatuh dalam julat peralihan ±3 hari (Zodiak Hibrid / Cusp).'
      : systemTab === 'cusp' && !profile.cusp && browseId === null
      ? 'Tarikh lahir anda tidak berada dalam julat ±3 hari peralihan — contoh di bawah untuk rujukan.'
      : undefined;

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Pengepala Modul */}
      <section className="glass-card rounded-3xl p-5 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-11 h-11 rounded-2xl bg-lavender-100 dark:bg-violet-950/70 text-lavender-600 dark:text-violet-300 flex items-center justify-center shrink-0">
              <Star className="w-5 h-5" />
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-lavender-600 dark:text-lavender-300">
                Modul Lengkap
              </p>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Zodiak (Cina, Barat &amp; Hibrid)
              </h1>
            </div>
          </div>
          <input
            type="date"
            aria-label="Tukar tarikh lahir untuk zodiak"
            value={birthParts.iso}
            onChange={(e) => {
              if (e.target.value) {
                onChangeDob(e.target.value);
                setBrowseId(null);
              }
            }}
            className="min-h-[42px] rounded-2xl bg-cream dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-3 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-lavender-400 dark:[color-scheme:dark]"
          />
        </div>

        {/* Ringkasan Pantas Profil Tarikh Lahir */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div className="rounded-2xl bg-lavender-50/70 dark:bg-violet-950/25 border border-lavender-200/70 dark:border-violet-800/40 p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-lavender-600 dark:text-lavender-300">
              Zodiak Barat
            </p>
            <p className="text-sm font-extrabold text-slate-900 dark:text-white mt-0.5">
              {profile.barat.nama}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {profile.barat.elemen} · {profile.barat.julat_tarikh}
            </p>
          </div>

          <div className="rounded-2xl bg-peach-50/80 dark:bg-orange-950/25 border border-peach-200/70 dark:border-orange-800/40 p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-peach-600 dark:text-peach-300">
              Hibrid / Cusp (±3 Hari)
            </p>
            {profile.cusp ? (
              <>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white mt-0.5">
                  {profile.cusp.label_pendek}
                </p>
                <p className="text-[11px] font-semibold text-peach-600 dark:text-peach-300 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Termasuk dalam julat Cusp
                </p>
              </>
            ) : (
              <>
                <p className="text-sm font-bold text-slate-700 dark:text-slate-300 mt-0.5">
                  Tiada Hibrid
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Zodiak Barat tulen
                </p>
              </>
            )}
          </div>

          <div className="rounded-2xl bg-sage-50/80 dark:bg-emerald-950/25 border border-sage-200/70 dark:border-emerald-800/40 p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-sage-700 dark:text-emerald-300">
              Zodiak Cina
            </p>
            <p className="text-sm font-extrabold text-slate-900 dark:text-white mt-0.5">
              {profile.cina.entry.nama} ({profile.cina.elemenTahun})
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
              Tahun {profile.cina.tahunCina} · {profile.cina.yinYang}
            </p>
          </div>
        </div>

        {/* Segmented Tabs: Barat | Hibrid/Cusp | Cina | Keserasian Jodoh */}
        <div
          role="tablist"
          aria-label="Pilih sistem zodiak"
          className="grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 rounded-3xl sm:rounded-full bg-slate-200/70 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60"
        >
          {(
            [
              { id: 'barat', label: 'Barat Biasa' },
              { id: 'cusp', label: 'Hibrid / Cusp' },
              { id: 'cina', label: 'Zodiak Cina' },
              { id: 'jodoh', label: 'Keserasian Jodoh' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={systemTab === tab.id}
              onClick={() => {
                setSystemTab(tab.id);
                setBrowseId(null);
              }}
              className={`min-h-[40px] rounded-full text-xs font-bold transition-all ${
                systemTab === tab.id
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {systemTab === 'jodoh' ? (
        <ZodiacCompatibilityTab defaultMaleDob={birthParts.iso} />
      ) : (
        <>
      {/* Butiran Zodiak Aktif + Ramalan Harian */}
      <section className="glass-card rounded-3xl p-5 shadow-sm">
        <ZodiacDetailPanel entry={activeEntry} extraMeta={extraMeta} />
      </section>

      {/* Senarai Jelajah 12 Zodiak */}
      <section className="glass-card rounded-3xl p-5 space-y-3 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            Jelajah Semua 12 {systemTab === 'cina' ? 'Zodiak Cina' : systemTab === 'cusp' ? 'Zodiak Hibrid / Cusp' : 'Zodiak Barat'}
          </h2>
          {browseId && (
            <button
              type="button"
              onClick={() => setBrowseId(null)}
              className="text-[11px] font-bold text-lavender-600 dark:text-lavender-300 hover:underline"
            >
              Kembali ke zodiak saya
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
          {list.map((item) => {
            const isSelected = activeEntry.id === item.id;
            const isMine =
              (systemTab === 'cina' && item.id === profile.cina.entry.id) ||
              (systemTab === 'barat' && item.id === profile.barat.id) ||
              (systemTab === 'cusp' && profile.cusp && item.id === profile.cusp.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setBrowseId(item.id)}
                className={`text-left rounded-2xl p-2.5 border transition-all ${
                  isSelected
                    ? 'bg-lavender-50 dark:bg-violet-950/60 border-lavender-400 dark:border-violet-500'
                    : 'bg-white/70 dark:bg-slate-900/50 border-slate-200/70 dark:border-slate-700/70 hover:border-lavender-300'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                    {item.label_pendek ?? item.nama}
                  </p>
                  {isMine && (
                    <span className="w-2 h-2 rounded-full bg-sage-400 shrink-0" title="Zodiak anda" />
                  )}
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  {item.elemen}
                </p>
              </button>
            );
          })}
        </div>
      </section>
        </>
      )}
    </div>
  );
}
