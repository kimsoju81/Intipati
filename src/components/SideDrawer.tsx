import {
  BookOpen,
  Compass,
  Grid2x2,
  Home,
  Moon,
  ScrollText,
  Sparkles,
  Star,
  StickyNote,
  Sun,
  X,
} from 'lucide-react';
import { PWAInstallButton } from './PWAInstallButton';

export type AppView =
  | 'home'
  | 'result'
  | 'primbon'
  | 'matrix'
  | 'pati'
  | 'metafizik'
  | 'zodiak'
  | 'perpustakaan';

interface SideDrawerProps {
  open: boolean;
  activeView: AppView;
  darkMode: boolean;
  onClose: () => void;
  onNavigate: (view: AppView) => void;
  onToggleDark: () => void;
  onOpenNotes: () => void;
}

const MENU_ITEMS: Array<{
  id: AppView;
  label: string;
  desc: string;
  icon: typeof Compass;
  accent: string;
}> = [
  {
    id: 'primbon',
    label: 'Primbon',
    desc: 'Kalkulator Weton, Jodoh, Hari Baik & carian',
    icon: ScrollText,
    accent: 'bg-sage-100 text-sage-700 dark:bg-emerald-950 dark:text-emerald-300',
  },
  {
    id: 'matrix',
    label: 'Matrix Destiny',
    desc: 'Rajah Oktagram SVG penuh & 22 Arcana',
    icon: Sparkles,
    accent: 'bg-lavender-100 text-lavender-600 dark:bg-violet-950 dark:text-violet-300',
  },
  {
    id: 'pati',
    label: 'Pati Rahsia',
    desc: 'Abjad Nama, Buruj & Ketika Bintang Tujuh',
    icon: Moon,
    accent: 'bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
  },
  {
    id: 'metafizik',
    label: 'Metafizik',
    desc: 'Piramid, Pola, Rumah, Kereta, Telefon & Hutang',
    icon: Grid2x2,
    accent: 'bg-peach-100 text-peach-600 dark:bg-orange-950 dark:text-orange-300',
  },
  {
    id: 'zodiak',
    label: 'Zodiak',
    desc: 'Cina, Barat, Hibrid/Cusp & ramalan harian',
    icon: Star,
    accent: 'bg-rose-100 text-rose-600 dark:bg-rose-950 dark:text-rose-300',
  },
  {
    id: 'perpustakaan',
    label: 'Perpustakaan',
    desc: 'Bacaan sahaja — 5 rak buku Bahasa Melayu',
    icon: BookOpen,
    accent: 'bg-lavender-50 text-lavender-600 dark:bg-indigo-950 dark:text-indigo-300',
  },
];

export function SideDrawer({
  open,
  activeView,
  darkMode,
  onClose,
  onNavigate,
  onToggleDark,
  onOpenNotes,
}: SideDrawerProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Menu navigasi sisi"
    >
      {/* Latar kabur */}
      <button
        type="button"
        aria-label="Tutup menu sisi"
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/35 backdrop-blur-[2px] animate-fade-in"
      />

      {/* Panel Sisi Kanan */}
      <aside className="relative z-10 w-[86%] max-w-xs h-full bg-[#faf9f6] dark:bg-slate-900 border-l border-slate-200/80 dark:border-slate-800 shadow-2xl flex flex-col animate-drawer-right">
        <div className="px-5 pt-safe h-16 flex items-center justify-between border-b border-slate-200/70 dark:border-slate-800">
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-white tracking-tight">
              Menu Modul
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Pilih sudut pandang atau bacaan
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup menu"
            className="min-h-[40px] min-w-[40px] rounded-2xl flex items-center justify-center text-slate-500 hover:bg-slate-200/60 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          <button
            type="button"
            onClick={() => {
              onNavigate('home');
              onClose();
            }}
            className={`w-full text-left rounded-2xl px-3.5 py-3 flex items-center gap-3 transition-colors border ${
              activeView === 'home' || activeView === 'result'
                ? 'bg-slate-900 text-white border-slate-900 dark:bg-lavender-500 dark:border-lavender-500'
                : 'bg-white/80 dark:bg-slate-800/70 border-slate-200/70 dark:border-slate-700/70 text-slate-800 dark:text-slate-100 hover:bg-white dark:hover:bg-slate-800'
            }`}
          >
            <span
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                activeView === 'home' || activeView === 'result'
                  ? 'bg-white/15 text-white'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              <Home className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold leading-tight">Menu Utama</p>
              <p
                className={`text-[11px] truncate mt-0.5 ${
                  activeView === 'home' || activeView === 'result'
                    ? 'text-slate-200'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                Semakan pantas Seorang & Pasangan
              </p>
            </div>
          </button>

          <div className="pt-2 pb-1 px-1">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              6 Modul Lengkap
            </p>
          </div>

          {MENU_ITEMS.map(({ id, label, desc, icon: Icon, accent }) => {
            const isActive = activeView === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  onNavigate(id);
                  onClose();
                }}
                className={`w-full text-left rounded-2xl px-3.5 py-3 flex items-center gap-3 transition-all border ${
                  isActive
                    ? 'bg-lavender-50 dark:bg-violet-950/60 border-lavender-300 dark:border-violet-600/60 text-slate-900 dark:text-white'
                    : 'bg-white/80 dark:bg-slate-800/70 border-slate-200/70 dark:border-slate-700/70 text-slate-800 dark:text-slate-100 hover:border-lavender-300 dark:hover:border-violet-500/60'
                }`}
              >
                <span
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${accent}`}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold leading-tight">{label}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug mt-0.5">
                    {desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="p-4 border-t border-slate-200/70 dark:border-slate-800 pb-safe space-y-2">
          <PWAInstallButton variant="drawer" onInstalled={onClose} />
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenNotes();
            }}
            className="w-full min-h-[44px] px-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
          >
            <span className="flex items-center gap-2">
              <StickyNote className="w-4 h-4 text-sage-500" />
              Nota &amp; Data Luar Talian
            </span>
          </button>
          <button
            type="button"
            onClick={onToggleDark}
            className="w-full min-h-[44px] px-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
          >
            <span className="flex items-center gap-2">
              {darkMode ? (
                <Sun className="w-4 h-4 text-peach-300" />
              ) : (
                <Moon className="w-4 h-4 text-lavender-500" />
              )}
              {darkMode ? 'Tukar ke Mod Cerah' : 'Tukar ke Mod Gelap'}
            </span>
          </button>
          <p className="text-[10px] text-center text-slate-400 dark:text-slate-500">
            100% luar talian · Data disimpan pada peranti anda
          </p>
        </div>
      </aside>
    </div>
  );
}
