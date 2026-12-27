import { useEffect, useMemo, useState } from 'react';
import { Bookmark } from 'lucide-react';
import { getLibraryBooks, type LibraryBook } from '../utils/libraryData';
import { BookReaderView, FONT_CLASSES } from './BookReaderView';

const BOOKMARKS_KEY = 'intipati_library_bookmarks_v1';
const FONTSIZE_KEY = 'intipati_reader_fontsize_v1';
const BOOKS_PER_SHELF = 3;

interface BookCoverTheme {
  shortTitle: string;
  arabicSubtitle?: string;
  coverGradient: string;
  spineColor: string;
  borderColor: string;
  foilColor: string;
  ribbonColor: string;
}

const BOOK_THEMES: Record<LibraryBook['id'], BookCoverTheme> = {
  metafizik: {
    shortTitle: 'Metafizik Sains Pernomboran',
    coverGradient: 'from-[#3b2568] via-[#4a2e82] to-[#261647]',
    spineColor: 'bg-[#221240]',
    borderColor: 'border-[#c4b5fd]/35',
    foilColor: 'text-[#e9d5ff]',
    ribbonColor: 'bg-amber-400',
  },
  primbon: {
    shortTitle: 'Kitab Primbon Adammakna',
    coverGradient: 'from-[#134e3a] via-[#19634a] to-[#0b3325]',
    spineColor: 'bg-[#09291e]',
    borderColor: 'border-[#a7f3d0]/35',
    foilColor: 'text-[#d1fae5]',
    ribbonColor: 'bg-amber-400',
  },
  matrix: {
    shortTitle: 'The Destiny Code Matrix',
    coverGradient: 'from-[#7c2d12] via-[#9a3b18] to-[#541c09]',
    spineColor: 'bg-[#451506]',
    borderColor: 'border-[#fed7aa]/35',
    foilColor: 'text-[#ffedd5]',
    ribbonColor: 'bg-amber-300',
  },
  pati: {
    shortTitle: 'Kitab Pati Rahsia',
    arabicSubtitle: 'فاتي رهسيا',
    coverGradient: 'from-[#1e293b] via-[#2c3c54] to-[#0f172a]',
    spineColor: 'bg-[#0b1120]',
    borderColor: 'border-[#fbbf24]/40',
    foilColor: 'text-[#fde68a]',
    ribbonColor: 'bg-amber-400',
  },
  zodiak: {
    shortTitle: 'Panduan Lengkap Zodiak',
    coverGradient: 'from-[#6b1d36] via-[#862544] to-[#471022]',
    spineColor: 'bg-[#380b1a]',
    borderColor: 'border-[#fecdd3]/35',
    foilColor: 'text-[#ffe4e6]',
    ribbonColor: 'bg-amber-300',
  },
};

function BookCoverEmblem({ id }: { id: LibraryBook['id'] }) {
  switch (id) {
    case 'metafizik':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-9 sm:h-9" fill="none" aria-hidden="true">
          <polygon points="18,4 32,30 4,30" stroke="currentColor" strokeWidth="1.4" />
          <polygon points="18,12 26,26 10,26" stroke="currentColor" strokeWidth="1" opacity="0.7" />
          <circle cx="18" cy="21" r="2.2" fill="currentColor" opacity="0.9" />
        </svg>
      );
    case 'primbon':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-9 sm:h-9" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="20" height="20" rx="2" stroke="currentColor" strokeWidth="1.3" />
          <rect
            x="8"
            y="8"
            width="20"
            height="20"
            rx="2"
            transform="rotate(45 18 18)"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <circle cx="18" cy="18" r="3.2" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case 'matrix':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-9 sm:h-9" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="13" stroke="currentColor" strokeWidth="1.1" opacity="0.7" />
          <polygon points="18,4 32,18 18,32 4,18" stroke="currentColor" strokeWidth="1.3" />
          <rect x="10.5" y="10.5" width="15" height="15" stroke="currentColor" strokeWidth="1.1" opacity="0.85" />
          <circle cx="18" cy="18" r="2.2" fill="currentColor" />
        </svg>
      );
    case 'pati':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-9 sm:h-9" fill="none" aria-hidden="true">
          <polygon
            points="18,3 22,13 33,13 24,19.5 27.5,30 18,23.5 8.5,30 12,19.5 3,13 14,13"
            stroke="currentColor"
            strokeWidth="1.15"
            opacity="0.85"
          />
          <circle cx="18" cy="18" r="5" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="18" cy="18" r="1.6" fill="currentColor" />
        </svg>
      );
    case 'zodiak':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7 sm:w-9 sm:h-9" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="13" stroke="currentColor" strokeWidth="1.1" strokeDasharray="2 2.5" opacity="0.75" />
          <path
            d="M21.5 11.2a7.5 7.5 0 1 0 3.3 13.6 6 6 0 1 1-3.3-13.6Z"
            stroke="currentColor"
            strokeWidth="1.35"
            fill="currentColor"
            fillOpacity="0.18"
          />
          <circle cx="24" cy="12" r="1.5" fill="currentColor" />
        </svg>
      );
  }
}

export function PerpustakaanSection() {
  const books = useMemo(() => getLibraryBooks(), []);
  const [selectedBookId, setSelectedBookId] = useState<LibraryBook['id'] | null>(null);
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [fontIdx, setFontIdx] = useState<number>(() => {
    try {
      const raw = Number(localStorage.getItem(FONTSIZE_KEY));
      return Number.isFinite(raw) && raw >= 0 && raw < FONT_CLASSES.length ? raw : 1;
    } catch {
      return 1;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {
      // Abaikan ralat storan
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem(FONTSIZE_KEY, String(fontIdx));
    } catch {
      // Abaikan ralat storan
    }
  }, [fontIdx]);

  const activeBook = books.find((b) => b.id === selectedBookId) ?? null;

  const toggleBookmark = (chapterId: string) => {
    setBookmarks((prev) =>
      prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId],
    );
  };

  const openBook = (book: LibraryBook) => {
    setSelectedBookId(book.id);
    setSelectedChapterId(book.bab[0]?.id ?? null);
  };

  const shelves = useMemo(() => {
    const rows: LibraryBook[][] = [];
    for (let i = 0; i < books.length; i += BOOKS_PER_SHELF) {
      rows.push(books.slice(i, i + BOOKS_PER_SHELF));
    }
    return rows;
  }, [books]);

  const totalChapters = useMemo(
    () => books.reduce((acc, b) => acc + b.bab.length, 0),
    [books],
  );

  if (!activeBook) {
    return (
      <div className="space-y-5 animate-fade-in">
        {/* Tajuk & Ringkasan Rak */}
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-lavender-600 dark:text-lavender-300">
            Rujukan Luar Talian
          </p>
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white [text-wrap:balance]">
            Rak Buku Perpustakaan
          </h2>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            <span>{books.length} Kitab Rujukan</span>
            <span aria-hidden="true">·</span>
            <span>{totalChapters} Bab</span>
            {bookmarks.length > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-lavender-600 dark:text-lavender-300 font-medium">
                  {bookmarks.length} Penanda Buku
                </span>
              </>
            )}
          </div>
        </div>

        {/* Kabinet Rak Buku (3 Buku Melintang Setiap Tingkat) */}
        <div className="rounded-3xl bg-[#f3ede2] dark:bg-[#141923] border border-[#e2d6c1] dark:border-slate-800/90 overflow-hidden shadow-sm">
          {shelves.map((shelfBooks, shelfIdx) => (
            <div
              key={shelfIdx}
              className={
                shelfIdx > 0
                  ? 'border-t border-[#e5dac6]/80 dark:border-slate-800/80'
                  : ''
              }
            >
              {/* Ruang Belakang Rak + Barisan 3 Ikon Buku */}
              <div className="relative pt-6 sm:pt-8 px-3 sm:px-6 bg-gradient-to-b from-black/[0.03] via-transparent to-black/[0.04] dark:from-black/30 dark:via-transparent dark:to-black/25">
                <div className="grid grid-cols-3 gap-3 sm:gap-6 items-end">
                  {shelfBooks.map((book) => {
                    const theme = BOOK_THEMES[book.id];
                    const savedCount = book.bab.filter((ch) =>
                      bookmarks.includes(ch.id),
                    ).length;

                    return (
                      <button
                        key={book.id}
                        type="button"
                        onClick={() => openBook(book)}
                        aria-label={`Buka buku ${book.tajuk}`}
                        className="group relative flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-lavender-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f3ede2] dark:focus-visible:ring-offset-[#141923] rounded-md"
                      >
                        {/* Reben Penanda Buku jika ada bookmark */}
                        {savedCount > 0 && (
                          <span
                            className={`absolute -top-1.5 right-2.5 sm:right-4 z-20 w-3.5 sm:w-4 h-5 sm:h-6 ${theme.ribbonColor} rounded-t-[2px] shadow-sm transition-transform duration-200 group-hover:-translate-y-1.5 [clip-path:polygon(0_0,100%_0,100%_100%,50%_76%,0_100%)]`}
                            aria-hidden="true"
                          />
                        )}

                        {/* Badan Ikon Buku Kulit Keras 3D */}
                        <div className="relative w-full max-w-[148px] aspect-[2/2.85] transition-transform duration-200 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.02] group-active:scale-[0.98]">
                          {/* Tepi Halaman Kertas (Atas & Kanan) */}
                          <div
                            className="absolute inset-y-[3px] -right-[4px] w-[5px] rounded-r-[3px] bg-gradient-to-r from-[#dfd8c8] via-[#f7f3ea] to-[#d6cebc] dark:from-[#cbd5e1] dark:via-[#f1f5f9] dark:to-[#94a3b8] border-y border-r border-black/15"
                            aria-hidden="true"
                          />

                          {/* Kulit Depan Buku */}
                          <div
                            className={`relative w-full h-full rounded-l-[4px] rounded-r-[7px] bg-gradient-to-br ${theme.coverGradient} shadow-[4px_6px_14px_rgba(15,23,42,0.28)] dark:shadow-[4px_8px_18px_rgba(0,0,0,0.65)] overflow-hidden flex`}
                          >
                            {/* Tulang Belakang (Spine) + Garis Lipatan */}
                            <div
                              className={`w-[11%] min-w-[10px] h-full ${theme.spineColor} border-r border-white/15 relative shrink-0`}
                              aria-hidden="true"
                            >
                              <div className="absolute inset-y-0 right-0 w-[2px] bg-black/35" />
                              <div className="absolute top-3 inset-x-0 h-[1px] bg-white/20" />
                              <div className="absolute bottom-3 inset-x-0 h-[1px] bg-white/20" />
                            </div>

                            {/* Muka Depan Kulit Buku */}
                            <div className="flex-1 p-1.5 sm:p-2.5 flex flex-col">
                              <div
                                className={`flex-1 rounded-[3px] border ${theme.borderColor} px-1.5 py-2 sm:px-2 sm:py-2.5 flex flex-col items-center justify-between text-center relative overflow-hidden`}
                              >
                                {/* Kilauan lembut kulit buku */}
                                <div
                                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/15 via-transparent to-white/10"
                                  aria-hidden="true"
                                />

                                {/* Emblem Kitab */}
                                <div className={`relative z-10 ${theme.foilColor} opacity-95`}>
                                  <BookCoverEmblem id={book.id} />
                                </div>

                                {/* Tajuk Ringkas Pada Kulit Buku */}
                                <div className="relative z-10 space-y-0.5 my-auto py-0.5">
                                  {theme.arabicSubtitle && (
                                    <p
                                      dir="rtl"
                                      className={`font-arabic text-[11px] sm:text-xs leading-tight ${theme.foilColor} opacity-90`}
                                    >
                                      {theme.arabicSubtitle}
                                    </p>
                                  )}
                                  <p
                                    className={`font-display font-bold text-[11px] sm:text-sm leading-[1.15] tracking-tight text-white line-clamp-3 drop-shadow-[0_1px_1px_rgba(0,0,0,0.45)]`}
                                  >
                                    {theme.shortTitle}
                                  </p>
                                </div>

                                {/* Garisan Bawah + Bilangan Bab */}
                                <div className="relative z-10 w-full pt-1 border-t border-white/15">
                                  <span className={`block text-[9px] sm:text-xs font-medium tracking-wide ${theme.foilColor} opacity-85 truncate tabular-nums`}>
                                    {book.bab.length} Bab
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Bayang Sentuhan Tapak Buku Atas Papan Rak */}
                        <div
                          className="w-[88%] max-w-[138px] h-1.5 -mt-0.5 rounded-full bg-black/25 dark:bg-black/60 blur-[2px] transition-opacity duration-200 group-hover:opacity-60"
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Papan Rak Kayu Berdimensi */}
              <div className="relative" aria-hidden="true">
                {/* Permukaan Atas Papan (Bevel) */}
                <div className="h-2 bg-gradient-to-b from-[#e9d5b5] to-[#d6b78a] dark:from-[#47382c] dark:to-[#362a20] border-t border-white/40 dark:border-white/5" />
                {/* Muka Depan Papan Rak */}
                <div className="h-3 sm:h-3.5 bg-gradient-to-b from-[#c7a170] via-[#b88f5b] to-[#9f7644] dark:from-[#2d2219] dark:via-[#241b14] dark:to-[#1a130e] border-b border-[#886235]/50 dark:border-black/70 shadow-[0_8px_14px_-4px_rgba(92,62,28,0.28)] dark:shadow-[0_10px_18px_-4px_rgba(0,0,0,0.75)]" />
              </div>

              {/* Label Tajuk & Info Ringkas Di Bawah Papan Rak (3 Lajur Sejajar) */}
              <div className="grid grid-cols-3 gap-3 sm:gap-6 px-3 sm:px-6 pt-3 pb-5">
                {shelfBooks.map((book) => {
                  const savedCount = book.bab.filter((ch) =>
                    bookmarks.includes(ch.id),
                  ).length;

                  return (
                    <button
                      key={`${book.id}-label`}
                      type="button"
                      onClick={() => openBook(book)}
                      className="text-center flex flex-col items-center gap-0.5 min-h-[44px] rounded-xl px-1 py-1 hover:bg-black/[0.03] dark:hover:bg-white/[0.04] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-lavender-500"
                    >
                      <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug line-clamp-2">
                        {book.tajuk}
                      </span>
                      <span className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        {book.bab.length} Bab
                        {book.jumlahHalaman ? ` · ${book.jumlahHalaman} hlm` : ''}
                      </span>
                      {savedCount > 0 && (
                        <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-lavender-600 dark:text-lavender-300 tabular-nums mt-0.5">
                          <Bookmark className="w-2.5 h-2.5 fill-current" />
                          {savedCount} tanda
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <BookReaderView
      book={activeBook}
      initialChapterId={selectedChapterId}
      bookmarks={bookmarks}
      onToggleBookmark={toggleBookmark}
      fontIdx={fontIdx}
      onChangeFontIdx={setFontIdx}
      onBack={() => setSelectedBookId(null)}
    />
  );
}
