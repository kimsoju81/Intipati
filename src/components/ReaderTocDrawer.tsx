import { useMemo, useState } from 'react';
import { BookmarkCheck, ChevronDown, ChevronRight, Search, X } from 'lucide-react';

export interface TocSubItem {
  label: string;
  globalPage: number;
}

export interface TocChapterEntry {
  id: string;
  number: string | number;
  title: string;
  summary: string;
  startGlobalPage: number;
  subItems: TocSubItem[];
}

export interface TocVolumeEntry {
  id: string;
  label: string;
  rangeLabel: string;
  startGlobalPage: number;
  chapters: TocChapterEntry[];
}

interface ReaderTocDrawerProps {
  open: boolean;
  bookTitle: string;
  chapters: TocChapterEntry[];
  volumes: TocVolumeEntry[];
  currentChapterId: string;
  bookmarkedIds: string[];
  onSelectPage: (globalPage: number) => void;
  onClose: () => void;
}

export function ReaderTocDrawer({
  open,
  bookTitle,
  chapters,
  volumes,
  currentChapterId,
  bookmarkedIds,
  onSelectPage,
  onClose,
}: ReaderTocDrawerProps) {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'bab' | 'jilid'>('bab');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const normalizedQuery = query.trim().toLowerCase();

  const filteredChapters = useMemo(() => {
    if (!normalizedQuery) return chapters;
    return chapters.filter(
      (ch) =>
        ch.title.toLowerCase().includes(normalizedQuery) ||
        ch.summary.toLowerCase().includes(normalizedQuery) ||
        String(ch.number).toLowerCase().includes(normalizedQuery) ||
        ch.subItems.some((sub) => sub.label.toLowerCase().includes(normalizedQuery)),
    );
  }, [chapters, normalizedQuery]);

  const filteredVolumes = useMemo(() => {
    if (!normalizedQuery) return volumes;
    return volumes
      .map((vol) => ({
        ...vol,
        chapters: vol.chapters.filter(
          (ch) =>
            ch.title.toLowerCase().includes(normalizedQuery) ||
            ch.summary.toLowerCase().includes(normalizedQuery) ||
            vol.label.toLowerCase().includes(normalizedQuery) ||
            ch.subItems.some((sub) => sub.label.toLowerCase().includes(normalizedQuery)),
        ),
      }))
      .filter((vol) => vol.chapters.length > 0);
  }, [volumes, normalizedQuery]);

  if (!open) return null;

  const toggleExpand = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleJump = (globalPage: number) => {
    onSelectPage(globalPage);
    onClose();
  };

  const renderChapterRow = (ch: TocChapterEntry) => {
    const isCurrent = ch.id === currentChapterId;
    const isBookmarked = bookmarkedIds.includes(ch.id);
    const hasSubs = ch.subItems.length > 0;
    const isOpen = expanded[ch.id] ?? (isCurrent || Boolean(normalizedQuery && hasSubs));

    return (
      <div
        key={ch.id}
        className={`rounded-2xl border transition-colors ${
          isCurrent
            ? 'border-violet-300 bg-violet-50/70 dark:border-violet-700/70 dark:bg-violet-950/30'
            : 'border-slate-200/70 bg-white/80 dark:border-slate-800 dark:bg-slate-900/70'
        }`}
      >
        <div className="flex items-start gap-1.5 p-2.5">
          {hasSubs ? (
            <button
              type="button"
              onClick={() => toggleExpand(ch.id)}
              aria-label={isOpen ? 'Tutup sub-tajuk' : 'Buka sub-tajuk'}
              className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            </button>
          ) : (
            <span className="mt-1.5 flex h-5 w-7 shrink-0 items-center justify-center text-[11px] font-semibold text-slate-400 dark:text-slate-500">
              {ch.number}
            </span>
          )}

          <button
            type="button"
            onClick={() => handleJump(ch.startGlobalPage)}
            className="min-w-0 flex-1 text-left"
          >
            <div className="flex items-start justify-between gap-2">
              <p
                className={`text-sm font-semibold leading-snug ${
                  isCurrent
                    ? 'text-violet-900 dark:text-violet-200'
                    : 'text-slate-800 dark:text-slate-100'
                }`}
              >
                {ch.title}
              </p>
              <div className="flex shrink-0 items-center gap-1 pt-0.5">
                {isBookmarked && (
                  <BookmarkCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                )}
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium tabular-nums text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {ch.startGlobalPage}
                </span>
              </div>
            </div>
            {ch.summary && (
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {ch.summary}
              </p>
            )}
          </button>
        </div>

        {hasSubs && isOpen && (
          <div className="space-y-1 border-t border-slate-200/70 px-3 py-2 dark:border-slate-800">
            {ch.subItems.map((sub, idx) => (
              <button
                key={`${ch.id}-sub-${idx}`}
                type="button"
                onClick={() => handleJump(sub.globalPage)}
                className="flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-left text-xs text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/80"
              >
                <span className="truncate">{sub.label}</span>
                <span className="shrink-0 tabular-nums text-[11px] text-slate-400 dark:text-slate-500">
                  {sub.globalPage}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Daftar Isi"
    >
      {/* Latar belakang malap */}
      <button
        type="button"
        aria-label="Tutup Daftar Isi"
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/45 backdrop-blur-[2px]"
      />

      {/* Laci sisi kanan */}
      <aside className="relative z-10 flex h-full w-[85vw] max-w-md flex-col border-l border-slate-200/80 bg-[#FDFCF8] shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        {/* Bar atas laci */}
        <div className="border-b border-slate-200/80 px-4 pb-3 pt-4 dark:border-slate-800">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                Daftar Isi
              </p>
              <h3 className="truncate text-sm font-bold text-slate-900 dark:text-white">
                {bookTitle}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari tajuk..."
              className="w-full rounded-full border border-slate-200 bg-white py-2 pl-9 pr-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-200/60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-violet-500 dark:focus:ring-violet-900/50"
            />
          </div>
        </div>

        {/* Senarai bab atau jilid */}
        <div className="flex-1 overflow-y-auto px-4 py-3">
          {activeTab === 'bab' ? (
            filteredChapters.length > 0 ? (
              <div className="space-y-2">{filteredChapters.map(renderChapterRow)}</div>
            ) : (
              <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
                Tiada tajuk ditemui untuk &ldquo;{query}&rdquo;.
              </div>
            )
          ) : filteredVolumes.length > 0 ? (
            <div className="space-y-3">
              {filteredVolumes.map((vol) => {
                const isOpen = expanded[vol.id] ?? true;
                return (
                  <div
                    key={vol.id}
                    className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 dark:border-slate-800 dark:bg-slate-900/70"
                  >
                    <button
                      type="button"
                      onClick={() => toggleExpand(vol.id)}
                      className="flex w-full items-center justify-between gap-2 px-3.5 py-3 text-left transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/70"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900 dark:text-white">
                          {vol.label}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {vol.rangeLabel} · Hlm. {vol.startGlobalPage}
                        </p>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="space-y-2 border-t border-slate-200/70 p-2.5 dark:border-slate-800">
                        {vol.chapters.map(renderChapterRow)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
              Tiada bahagian ditemui untuk &ldquo;{query}&rdquo;.
            </div>
          )}
        </div>

        {/* Bar tab bawah laci: Bab & Jilid */}
        <div className="border-t border-slate-200/80 bg-[#FAF9F6] px-4 py-3 dark:border-slate-800 dark:bg-slate-950/90">
          <div className="grid grid-cols-2 rounded-full bg-slate-200/70 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setActiveTab('bab')}
              className={`rounded-full py-2 text-xs font-semibold transition-all ${
                activeTab === 'bab'
                  ? 'bg-slate-900 text-white shadow-sm dark:bg-white dark:text-slate-900'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Bab ({chapters.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('jilid')}
              className={`rounded-full py-2 text-xs font-semibold transition-all ${
                activeTab === 'jilid'
                  ? 'bg-slate-900 text-white shadow-sm dark:bg-white dark:text-slate-900'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Jilid ({volumes.length})
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}

export default ReaderTocDrawer;
