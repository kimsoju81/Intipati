import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode, type TouchEvent } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Languages,
  Lightbulb,
  List,
  Minus,
  MoreHorizontal,
  Plus,
  Search,
  X,
} from 'lucide-react';
import type { ChapterStatus, LibraryBook, LibraryChapter } from '../utils/libraryData';
import {
  ReaderTocDrawer,
  type TocChapterEntry,
  type TocSubItem,
  type TocVolumeEntry,
} from './ReaderTocDrawer';

export const FONT_CLASSES = ['text-xs', 'text-sm', 'text-base', 'text-lg'] as const;
export const FONT_LABELS = ['Kecil', 'Biasa', 'Besar', 'Sangat Besar'] as const;

type ReaderLangMode = 'asal' | 'melayu' | 'dwi';

interface ReaderPage {
  globalPage: number;
  chapter: LibraryChapter;
  chapterId: string;
  chapterPage: number;
  chapterTotalPages: number;
  blocks: string[];
  showArabic: boolean;
  arabicText?: string;
}

export function renderInlineFormatting(text: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-slate-900 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic text-slate-700 dark:text-slate-300">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

export function renderChapterBlock(block: string, blockIdx: number): ReactNode {
  const trimmed = block.trim();
  if (!trimmed) return null;

  // Tajuk blok (cth: **Tajuk Bahagian**)
  if (trimmed.startsWith('**') && trimmed.endsWith('**') && !trimmed.includes('\n')) {
    return (
      <h4
        key={blockIdx}
        className="mt-2 border-l-2 border-violet-400 pl-3 text-[1.02em] font-bold leading-snug text-slate-900 dark:border-violet-500 dark:text-white"
      >
        {trimmed.slice(2, -2)}
      </h4>
    );
  }

  const lines = trimmed.split('\n').map((l) => l.trim()).filter(Boolean);

  // Jadual Markdown ringkas
  if (lines.length >= 2 && lines.every((l) => l.startsWith('|') && l.endsWith('|'))) {
    const parseRow = (row: string) =>
      row
        .slice(1, -1)
        .split('|')
        .map((c) => c.trim());
    const headers = parseRow(lines[0]);
    const bodyLines = lines.slice(1).filter((l) => !/^\|[\s:|-]+\|$/.test(l));
    return (
      <div
        key={blockIdx}
        className="my-2 overflow-x-auto rounded-2xl border border-stone-200 dark:border-slate-700"
      >
        <table className="w-full border-collapse text-left text-[0.9em]">
          <thead className="bg-stone-100/90 dark:bg-slate-800">
            <tr>
              {headers.map((h, i) => (
                <th
                  key={i}
                  className="border-b border-stone-200 px-3 py-2 font-semibold text-slate-800 dark:border-slate-700 dark:text-slate-100"
                >
                  {renderInlineFormatting(h)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bodyLines.map((row, rIdx) => (
              <tr
                key={rIdx}
                className="border-b border-stone-100 last:border-b-0 odd:bg-white/70 even:bg-stone-50/60 dark:border-slate-800 dark:odd:bg-slate-900 dark:even:bg-slate-800/40"
              >
                {parseRow(row).map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className="px-3 py-2 align-top text-slate-700 dark:text-slate-300"
                  >
                    {renderInlineFormatting(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // Senarai bullet / bernombor
  const isBulletList = lines.every((l) => /^[-•*]\s+/.test(l));
  const isOrderedList = lines.every((l) => /^\d+[.)]\s+/.test(l));

  if (isBulletList) {
    return (
      <ul key={blockIdx} className="space-y-1.5 pl-5 text-slate-700 dark:text-slate-200 list-disc">
        {lines.map((line, i) => (
          <li key={i} className="leading-[1.8]">
            {renderInlineFormatting(line.replace(/^[-•*]\s+/, ''))}
          </li>
        ))}
      </ul>
    );
  }

  if (isOrderedList) {
    return (
      <ol
        key={blockIdx}
        className="space-y-1.5 pl-5 text-slate-700 dark:text-slate-200 list-decimal"
      >
        {lines.map((line, i) => (
          <li key={i} className="leading-[1.8]">
            {renderInlineFormatting(line.replace(/^\d+[.)]\s+/, ''))}
          </li>
        ))}
      </ol>
    );
  }

  // Petikan nota / amaran
  if (lines.every((l) => l.startsWith('>'))) {
    return (
      <blockquote
        key={blockIdx}
        className="rounded-r-2xl border-l-4 border-amber-400 bg-amber-50/70 px-4 py-3 text-slate-700 dark:border-amber-500 dark:bg-amber-950/30 dark:text-slate-200"
      >
        {lines.map((l, i) => (
          <p key={i} className="leading-[1.8]">
            {renderInlineFormatting(l.replace(/^>\s?/, ''))}
          </p>
        ))}
      </blockquote>
    );
  }

  const arChars = (trimmed.match(/[\u0600-\u06FF]/g) || []).length;
  const latinChars = (trimmed.match(/[A-Za-z]/g) || []).length;
  if (arChars >= 4 && arChars > latinChars * 2) {
    return (
      <p
        key={blockIdx}
        dir="rtl"
        lang="ar"
        className="font-arabic rounded-2xl border border-emerald-200/70 bg-emerald-50/45 px-4 py-3 text-right text-[1.15em] leading-[2.15] text-slate-900 dark:border-emerald-900/50 dark:bg-emerald-950/20 dark:text-slate-100"
      >
        {lines.map((line, i) => (
          <Fragment key={i}>
            {line}
            {i < lines.length - 1 && <br />}
          </Fragment>
        ))}
      </p>
    );
  }

  return (
    <p key={blockIdx} className="leading-[1.85] text-slate-700 dark:text-slate-200">
      {lines.map((line, i) => (
        <Fragment key={i}>
          {renderInlineFormatting(line)}
          {i < lines.length - 1 && <br />}
        </Fragment>
      ))}
    </p>
  );
}

export function renderChapterContent(content: string): ReactNode {
  const blocks = content.split(/\n\s*\n/).filter((b) => b.trim().length > 0);
  return <div className="space-y-4">{blocks.map((b, i) => renderChapterBlock(b, i))}</div>;
}

export function ChapterStatusBadge({ status }: { status: ChapterStatus }) {
  if (status === 'lengkap') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
        <CheckCircle2 className="h-3 w-3" />
        Lengkap
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-medium text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
      <AlertCircle className="h-3 w-3" />
      Perlu Semakan Manual
    </span>
  );
}

function summarizeChapter(content: string): string {
  const cleaned = content
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .find(
      (b) =>
        b.length > 0 &&
        !(b.startsWith('**') && b.endsWith('**') && !b.includes('\n')) &&
        !b.startsWith('|'),
    );
  if (!cleaned) return '';
  return cleaned
    .replace(/\*\*|\*/g, '')
    .replace(/^[-•>\d.)]+\s*/gm, '')
    .replace(/\s+/g, ' ')
    .slice(0, 95)
    .trim();
}

function buildPagesAndToc(book: LibraryBook): {
  pages: ReaderPage[];
  tocChapters: TocChapterEntry[];
  tocVolumes: TocVolumeEntry[];
} {
  const pages: ReaderPage[] = [];
  const tocChapters: TocChapterEntry[] = [];

  for (const ch of book.bab) {
    const rawBlocks = ch.content
      .split(/\n\s*\n/)
      .map((b) => b.trim())
      .filter(Boolean);
    const hasArabic = Boolean(ch.arabicText?.trim());
    const safeBlocks = rawBlocks.length > 0 ? rawBlocks : [''];

    // Kumpulkan 2–3 blok (~650–950 aksara) untuk satu halaman selesa telefon pintar
    const grouped: string[][] = [];
    let currentGroup: string[] = [];
    let currentLen = 0;

    for (const block of safeBlocks) {
      const blockLen = block.length;
      const shouldFlush =
        currentGroup.length > 0 &&
        (currentGroup.length >= 3 || currentLen + blockLen > 850);
      if (shouldFlush) {
        grouped.push(currentGroup);
        currentGroup = [];
        currentLen = 0;
      }
      currentGroup.push(block);
      currentLen += blockLen;
    }
    if (currentGroup.length > 0) grouped.push(currentGroup);

    const startGlobalPage = pages.length + 1;
    const chapterTotalPages = grouped.length;
    const subItems: TocSubItem[] = [];

    grouped.forEach((blocks, idx) => {
      const globalPage = pages.length + 1;
      for (const blk of blocks) {
        const isHeading = blk.startsWith('**') && blk.endsWith('**') && !blk.includes('\n');
        if (isHeading) {
          const headingText = blk.slice(2, -2).trim();
          if (headingText && headingText.length <= 72 && headingText !== ch.title) {
            subItems.push({ label: headingText, globalPage });
          }
        }
      }

      pages.push({
        globalPage,
        chapter: ch,
        chapterId: ch.id,
        chapterPage: idx + 1,
        chapterTotalPages,
        blocks,
        showArabic: idx === 0 && hasArabic,
        arabicText: idx === 0 && hasArabic ? ch.arabicText : undefined,
      });
    });

    if (subItems.length === 0 && ch.keyTakeaways && ch.keyTakeaways.length > 0) {
      subItems.push({
        label: 'Intipati Utama',
        globalPage: startGlobalPage + chapterTotalPages - 1,
      });
    }

    tocChapters.push({
      id: ch.id,
      number: ch.number,
      title: ch.title,
      summary: summarizeChapter(ch.content),
      startGlobalPage,
      subItems,
    });
  }

  // Kumpulkan bab ke dalam Jilid / Bahagian (4–5 bab setiap bahagian)
  const chunkSize = tocChapters.length <= 6 ? 3 : 4;
  const tocVolumes: TocVolumeEntry[] = [];
  for (let i = 0; i < tocChapters.length; i += chunkSize) {
    const slice = tocChapters.slice(i, i + chunkSize);
    const volNum = Math.floor(i / chunkSize) + 1;
    const first = slice[0];
    const last = slice[slice.length - 1];
    tocVolumes.push({
      id: `vol-${volNum}`,
      label: `Bahagian ${volNum}`,
      rangeLabel:
        slice.length === 1
          ? `Bab ${first.number}`
          : `Bab ${first.number}–${last.number}`,
      startGlobalPage: first.startGlobalPage,
      chapters: slice,
    });
  }

  return { pages, tocChapters, tocVolumes };
}

interface BookReaderViewProps {
  book: LibraryBook;
  initialChapterId?: string | null;
  bookmarks: string[];
  onToggleBookmark: (chapterId: string) => void;
  fontIdx: number;
  onChangeFontIdx: (idx: number) => void;
  onBack: () => void;
}

export function BookReaderView({
  book,
  initialChapterId,
  bookmarks,
  onToggleBookmark,
  fontIdx,
  onChangeFontIdx,
  onBack,
}: BookReaderViewProps) {
  const { pages, tocChapters, tocVolumes } = useMemo(() => buildPagesAndToc(book), [book]);
  const totalPages = Math.max(1, pages.length);

  const hasArabicBook = useMemo(
    () => book.bab.some((b) => Boolean(b.arabicText?.trim())),
    [book],
  );

  const resolveInitialPage = () => {
    if (initialChapterId) {
      const found = pages.find((p) => p.chapterId === initialChapterId);
      if (found) return found.globalPage;
    }
    return 1;
  };

  const [currentGlobalPage, setCurrentGlobalPage] = useState<number>(resolveInitialPage);
  const [langMode, setLangMode] = useState<ReaderLangMode>(hasArabicBook ? 'dwi' : 'melayu');
  const [tocOpen, setTocOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [pageMenuOpen, setPageMenuOpen] = useState(false);

  const pageTopRef = useRef<HTMLDivElement | null>(null);
  const malayRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    setCurrentGlobalPage(resolveInitialPage());
    setLangMode(hasArabicBook ? 'dwi' : 'melayu');
    setSearchOpen(false);
    setSearchQuery('');
    setPageMenuOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [book.id, initialChapterId]);

  const safePageIdx = Math.min(Math.max(currentGlobalPage - 1, 0), pages.length - 1);
  const current = pages[safePageIdx];
  const isBookmarked = current ? bookmarks.includes(current.chapterId) : false;

  const goToPage = (target: number) => {
    const clamped = Math.min(Math.max(1, Math.round(target)), totalPages);
    setCurrentGlobalPage(clamped);
    setPageMenuOpen(false);
    pageTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.changedTouches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) >= 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0 && currentGlobalPage < totalPages) {
        goToPage(currentGlobalPage + 1);
      } else if (dx > 0 && currentGlobalPage > 1) {
        goToPage(currentGlobalPage - 1);
      }
    }
  };

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: Array<{ globalPage: number; chapterTitle: string; snippet: string }> = [];
    for (const p of pages) {
      const hay = `${p.chapter.title} ${p.blocks.join(' ')} ${p.arabicText ?? ''}`.toLowerCase();
      if (hay.includes(q)) {
        const joined = p.blocks.join(' ').replace(/\*\*|\*/g, '').replace(/\s+/g, ' ');
        const matchIdx = joined.toLowerCase().indexOf(q);
        const start = Math.max(0, matchIdx - 36);
        const snippet =
          matchIdx >= 0
            ? `${start > 0 ? '…' : ''}${joined.slice(start, start + 110)}${
                start + 110 < joined.length ? '…' : ''
              }`
            : summarizeChapter(joined);
        results.push({
          globalPage: p.globalPage,
          chapterTitle: `${p.chapter.title} (${p.chapterPage}/${p.chapterTotalPages})`,
          snippet,
        });
        if (results.length >= 25) break;
      }
    }
    return results;
  }, [pages, searchQuery]);

  const handleTranslateCurrent = () => {
    if (!current) return;
    if (langMode === 'asal') {
      setLangMode('melayu');
    } else if (langMode === 'melayu' && current.showArabic) {
      setLangMode('dwi');
    } else if (langMode !== 'melayu') {
      setLangMode('melayu');
    }
    setTimeout(() => {
      malayRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  if (!current) return null;

  const isLastChapterPage = current.chapterPage === current.chapterTotalPages;
  const showArabicBlock =
    (langMode === 'asal' || langMode === 'dwi') && Boolean(current.arabicText?.trim());
  const showNoArabicNotice = langMode === 'asal' && !current.arabicText?.trim();
  const showMalayBlock = langMode === 'melayu' || langMode === 'dwi';
  const asalLabel = hasArabicBook ? 'Arab Sahaja' : 'Asal Sahaja';

  return (
    <div ref={pageTopRef} className="-mx-4 flex min-h-[calc(100vh-5rem)] flex-col sm:mx-0">
      {/* A. Bar Atas (Top Sticky Header - 2 Baris Padat) */}
      <header className="sticky top-0 z-30 border-b border-stone-200/90 bg-[#FAF9F6]/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">
        {/* Baris Pertama */}
        <div className="flex items-center justify-between gap-2 px-3 py-2.5 sm:px-4">
          <button
            type="button"
            onClick={onBack}
            aria-label="Kembali ke rak buku"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-stone-200 bg-white text-slate-700 shadow-sm transition-colors hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <h2 className="min-w-0 flex-1 truncate text-center text-sm font-bold text-slate-900 dark:text-white">
            {book.tajuk}
          </h2>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Cari dalam buku"
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                searchOpen
                  ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
                  : 'border-stone-200 bg-white text-slate-700 hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setTocOpen(true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 text-xs font-semibold text-slate-800 shadow-sm transition-colors hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <List className="h-3.5 w-3.5" />
              <span>Daftar Isi</span>
            </button>
          </div>
        </div>

        {/* Baris Kedua (Bar Status Nipis) */}
        <div className="flex items-center justify-between gap-3 border-t border-stone-200/70 bg-stone-100/70 px-4 py-1.5 text-[11px] dark:border-slate-800/90 dark:bg-slate-900/70">
          <p className="min-w-0 truncate font-medium text-slate-600 dark:text-slate-300">
            <span className="text-slate-400 dark:text-slate-500">Bab Semasa:</span>{' '}
            <span className="font-semibold text-slate-800 dark:text-slate-100">
              {current.chapter.title}
            </span>
          </p>
          <span className="shrink-0 font-semibold tabular-nums text-slate-700 dark:text-slate-200">
            {current.chapterPage}/{current.chapterTotalPages}
          </span>
        </div>

        {/* Bar Carian Dalam Buku (Boleh Lipat) */}
        {searchOpen && (
          <div className="border-t border-stone-200/80 bg-white px-3 py-2.5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari perkataan dalam buku ini..."
                  className="w-full rounded-full border border-stone-200 bg-[#FAF9F6] py-1.5 pl-8 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-violet-400 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery('');
                }}
                aria-label="Tutup carian"
                className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500 hover:bg-stone-100 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {searchQuery.trim() && (
              <div className="mt-2 max-h-56 space-y-1.5 overflow-y-auto">
                {searchResults.length > 0 ? (
                  searchResults.map((res) => (
                    <button
                      key={`${res.globalPage}-${res.chapterTitle}`}
                      type="button"
                      onClick={() => {
                        goToPage(res.globalPage);
                        setSearchOpen(false);
                      }}
                      className="w-full rounded-xl border border-stone-200/80 bg-[#FDFCF8] px-3 py-2 text-left transition-colors hover:border-violet-300 dark:border-slate-700 dark:bg-slate-800/80"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-xs font-semibold text-slate-800 dark:text-slate-100">
                          {res.chapterTitle}
                        </span>
                        <span className="shrink-0 text-[10px] font-medium tabular-nums text-violet-600 dark:text-violet-400">
                          Hlm. {res.globalPage}
                        </span>
                      </div>
                      <p className="mt-0.5 line-clamp-2 text-[11px] text-slate-500 dark:text-slate-400">
                        {res.snippet}
                      </p>
                    </button>
                  ))
                ) : (
                  <p className="py-3 text-center text-xs text-slate-500 dark:text-slate-400">
                    Tiada padanan ditemui.
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </header>

      {/* B. Ruang Bacaan Utama (Gaya Halaman Buku Sebenar) */}
      <main
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="flex-1 bg-[#F6FAF7] px-3 py-4 dark:bg-slate-950 sm:px-6"
      >
        <article className="relative mx-auto flex min-h-[60vh] max-w-2xl flex-col rounded-2xl border border-stone-200/90 bg-[#FDFCF8] px-5 pb-8 pt-4 shadow-[0_6px_28px_-14px_rgba(15,23,42,0.16)] dark:border-slate-800 dark:bg-slate-900 sm:rounded-3xl sm:px-9 sm:pb-10">
          {/* Pengepala Halaman Kecil: Garisan nipis + nombor halaman + menu (...) */}
          <div className="relative mb-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-stone-200 dark:bg-slate-700/80" />
            <span className="shrink-0 text-[11px] font-semibold tabular-nums text-stone-500 dark:text-slate-400">
              {current.chapterPage}/{current.chapterTotalPages}
            </span>
            <div className="h-px flex-1 bg-stone-200 dark:bg-slate-700/80" />

            <button
              type="button"
              onClick={() => setPageMenuOpen((prev) => !prev)}
              aria-label="Pilihan halaman"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-stone-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
            >
              <MoreHorizontal className="h-4 w-4" />
            </button>

            {pageMenuOpen && (
              <div className="absolute right-0 top-9 z-20 w-56 rounded-2xl border border-stone-200 bg-white p-3 shadow-xl dark:border-slate-700 dark:bg-slate-800">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Tetapan Bacaan
                </p>

                <div className="mb-3 flex items-center justify-between rounded-xl bg-stone-100 p-1.5 dark:bg-slate-900">
                  <button
                    type="button"
                    onClick={() => onChangeFontIdx(Math.max(0, fontIdx - 1))}
                    disabled={fontIdx === 0}
                    aria-label="Kecilkan tulisan"
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-slate-700 shadow-sm disabled:opacity-40 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    {FONT_LABELS[fontIdx]}
                  </span>
                  <button
                    type="button"
                    onClick={() => onChangeFontIdx(Math.min(FONT_CLASSES.length - 1, fontIdx + 1))}
                    disabled={fontIdx === FONT_CLASSES.length - 1}
                    aria-label="Besarkan tulisan"
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-slate-700 shadow-sm disabled:opacity-40 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onToggleBookmark(current.chapterId);
                    setPageMenuOpen(false);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-stone-200 bg-[#FAF9F6] py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                >
                  {isBookmarked ? (
                    <>
                      <BookmarkCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>Buang Penanda Bab</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
                      <span>Simpan Penanda Bab</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Kepala Bab pada halaman 1 setiap bab */}
          {current.chapterPage === 1 && (
            <div className="mb-5 border-b border-stone-200/80 pb-4 dark:border-slate-800">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
                  Bab {current.chapter.number}
                </span>
                <div className="flex items-center gap-2">
                  <ChapterStatusBadge status={current.chapter.status} />
                  {isBookmarked && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-semibold text-violet-700 dark:bg-violet-950/60 dark:text-violet-300">
                      <BookmarkCheck className="h-3 w-3" />
                      Ditanda
                    </span>
                  )}
                </div>
              </div>
              <h1 className="text-lg font-bold leading-snug text-slate-900 dark:text-white sm:text-xl">
                {current.chapter.title}
              </h1>
            </div>
          )}

          {/* Kandungan Halaman */}
          <div className={`flex-1 space-y-5 ${FONT_CLASSES[fontIdx]}`}>
            {/* Teks Arab (RTL) */}
            {showArabicBlock && current.arabicText && (
              <div
                dir="rtl"
                lang="ar"
                className="font-arabic rounded-2xl border border-emerald-200/70 bg-emerald-50/45 px-5 py-4 text-right text-xl leading-[2.2] text-slate-900 dark:border-emerald-900/50 dark:bg-emerald-950/20 dark:text-slate-100 sm:text-2xl"
              >
                {current.arabicText}
              </div>
            )}

            {/* Nota sopan jika memilih Arab Sahaja pada bab tanpa teks Arab */}
            {showNoArabicNotice && (
              <div className="rounded-2xl border border-amber-200 bg-amber-50/75 px-4 py-4 text-sm leading-relaxed text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
                <p className="font-semibold">Teks Asal Bahasa Arab Tidak Disertakan</p>
                <p className="mt-1 text-xs leading-relaxed opacity-90">
                  Halaman ini bersumberkan rujukan dan terjemahan Bahasa Melayu tanpa petikan
                  asal Bahasa Arab. Sila pilih tab <strong>Melayu Sahaja</strong> atau{' '}
                  <strong>Dwi-bahasa</strong> untuk meneruskan bacaan.
                </p>
              </div>
            )}

            {/* Teks Bahasa Melayu (LTR) */}
            {showMalayBlock && (
              <div ref={malayRef} dir="ltr" className="space-y-4">
                {current.blocks.map((block, idx) => renderChapterBlock(block, idx))}
              </div>
            )}

            {/* Intipati Utama pada halaman terakhir bab */}
            {showMalayBlock &&
              isLastChapterPage &&
              current.chapter.keyTakeaways &&
              current.chapter.keyTakeaways.length > 0 && (
                <div className="mt-6 rounded-2xl border border-violet-200/80 bg-violet-50/55 p-4 dark:border-violet-900/50 dark:bg-violet-950/25">
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold text-violet-800 dark:text-violet-300">
                    <Lightbulb className="h-4 w-4 shrink-0" />
                    <span>Intipati Utama Bab</span>
                  </div>
                  <ul className="space-y-1.5 pl-4 text-xs leading-relaxed text-slate-700 list-disc dark:text-slate-300">
                    {current.chapter.keyTakeaways.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
          </div>

          {/* Kaki halaman kecil */}
          <div className="mt-8 flex items-center justify-between border-t border-stone-200/70 pt-3 text-[11px] text-stone-400 dark:border-slate-800 dark:text-slate-500">
            <span className="truncate">{book.pengarang}</span>
            <span className="shrink-0 tabular-nums">
              Leret kiri/kanan · {current.globalPage}/{totalPages}
            </span>
          </div>
        </article>
      </main>

      {/* C. Bar Navigasi Bawah (Bottom Sticky Reader Dock - 3 Baris Padat) */}
      <footer className="sticky bottom-0 z-30 border-t border-stone-200/90 bg-[#FAF9F6]/95 px-3 pb-3 pt-2 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95 sm:px-4">
        <div className="mx-auto max-w-2xl space-y-2">
          {/* Baris 1 (Scrubber / Penggelongsor) */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goToPage(currentGlobalPage - 1)}
              disabled={currentGlobalPage <= 1}
              aria-label="Halaman sebelumnya"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-stone-200 bg-white text-slate-700 transition-colors hover:bg-stone-100 disabled:opacity-35 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <input
                type="range"
                min={1}
                max={totalPages}
                value={currentGlobalPage}
                onChange={(e) => goToPage(Number(e.target.value))}
                aria-label="Pilih halaman"
                className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-stone-200 accent-slate-900 dark:bg-slate-700 dark:accent-violet-400"
              />
              <p className="text-center text-[10px] font-medium tabular-nums text-slate-500 dark:text-slate-400">
                {current.chapterPage}/{current.chapterTotalPages} ({current.globalPage}/{totalPages})
              </p>
            </div>

            <button
              type="button"
              onClick={() => goToPage(currentGlobalPage + 1)}
              disabled={currentGlobalPage >= totalPages}
              aria-label="Halaman seterusnya"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-stone-200 bg-white text-slate-700 transition-colors hover:bg-stone-100 disabled:opacity-35 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Baris 2 (Suis Bahasa - Segmented Pill Control) */}
          <div className="grid grid-cols-3 rounded-full bg-stone-200/75 p-0.5 dark:bg-slate-800">
            {(
              [
                { id: 'asal', label: asalLabel },
                { id: 'melayu', label: 'Melayu Sahaja' },
                { id: 'dwi', label: 'Dwi-bahasa' },
              ] as const
            ).map((tab) => {
              const active = langMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setLangMode(tab.id)}
                  className={`truncate rounded-full px-2 py-1.5 text-[11px] font-semibold transition-all ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Baris 3 (Tindakan Pantas) */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleTranslateCurrent}
              className="flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-slate-900 px-4 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-slate-800 dark:bg-violet-600 dark:hover:bg-violet-500"
            >
              <Languages className="h-4 w-4 shrink-0" />
              <span className="truncate">Terjemah Halaman Semasa</span>
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Cari dalam buku"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stone-200 bg-white text-slate-700 transition-colors hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setTocOpen(true)}
              aria-label="Buka Daftar Isi"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stone-200 bg-white text-slate-700 transition-colors hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </footer>

      {/* D. Laci Sisi Kanan "Daftar Isi" */}
      <ReaderTocDrawer
        open={tocOpen}
        bookTitle={book.tajuk}
        chapters={tocChapters}
        volumes={tocVolumes}
        currentChapterId={current.chapterId}
        bookmarkedIds={bookmarks}
        onSelectPage={goToPage}
        onClose={() => setTocOpen(false)}
      />
    </div>
  );
}

export default BookReaderView;
