import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Menu, Moon, Sparkles, Sun } from 'lucide-react';
import {
  calculatePyramid,
  getStatusWang,
  parseBirthDate,
} from './utils/metafizik';
import { calculateMatrixDestiny, getArcanaInfo } from './utils/matrixDestiny';
import { getWeton } from './utils/primbon';
import { calculateCoupleAnalysis } from './utils/compatibility';
import {
  evaluateZodiacCompatibility,
  getFullZodiacProfile,
  getLocalIsoDate,
} from './utils/zodiak';
import {
  evaluatePeristiwa,
  type EventType,
  type HijriOffset,
} from './utils/peristiwa';
import {
  HomeLanding,
  type HomeMode,
  type SavedResultRecord,
} from './components/HomeLanding';
import { SideDrawer, type AppView } from './components/SideDrawer';
import { UnifiedResultView } from './components/UnifiedResultView';
import { PeristiwaResultView } from './components/PeristiwaResultView';
import { MetafizikModule } from './components/MetafizikModule';
import { PrimbonSection } from './components/PrimbonSection';
import { MatrixDestinySection } from './components/MatrixDestinySection';
import { PatiRahsiaSection } from './components/PatiRahsiaSection';
import { ZodiakSection } from './components/ZodiakSection';
import { PerpustakaanSection } from './components/PerpustakaanSection';

const STORAGE_DARK_KEY = 'intipati_dark_mode_v1';
const STORAGE_HISTORY_KEY = 'intipati_history_v1';
const STORAGE_SINGLE_DOB_KEY = 'mp_last_dob_v1';
const STORAGE_SINGLE_NAME_KEY = 'mp_last_name_v1';
const STORAGE_MALE_DOB_KEY = 'intipati_male_dob_v1';
const STORAGE_MALE_NAME_KEY = 'intipati_male_name_v1';
const STORAGE_FEMALE_DOB_KEY = 'intipati_female_dob_v1';
const STORAGE_FEMALE_NAME_KEY = 'intipati_female_name_v1';
const STORAGE_HIJRI_OFFSET_KEY = 'intipati_hijri_offset_v1';

const DEFAULT_MALE_DOB = '1987-06-26';
const DEFAULT_FEMALE_DOB = '1997-12-29';

function loadHistory(): SavedResultRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readString(key: string, fallback = ''): string {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

function readDate(key: string, fallback: string): string {
  const val = readString(key, fallback);
  return parseBirthDate(val) ? val : fallback;
}

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_DARK_KEY);
      if (saved === 'true') return true;
      if (saved === 'false') return false;
      return false;
    } catch {
      return false;
    }
  });

  const [mode, setMode] = useState<HomeMode>('seorang');
  const [singleName, setSingleName] = useState(() =>
    readString(STORAGE_SINGLE_NAME_KEY, ''),
  );
  const [singleDob, setSingleDob] = useState(() =>
    readDate(STORAGE_SINGLE_DOB_KEY, DEFAULT_MALE_DOB),
  );
  const [maleName, setMaleName] = useState(() =>
    readString(STORAGE_MALE_NAME_KEY, ''),
  );
  const [maleDob, setMaleDob] = useState(() =>
    readDate(STORAGE_MALE_DOB_KEY, DEFAULT_MALE_DOB),
  );
  const [femaleName, setFemaleName] = useState(() =>
    readString(STORAGE_FEMALE_NAME_KEY, ''),
  );
  const [femaleDob, setFemaleDob] = useState(() =>
    readDate(STORAGE_FEMALE_DOB_KEY, DEFAULT_FEMALE_DOB),
  );
  const [eventDate, setEventDate] = useState<string>(() => getLocalIsoDate(0));
  const [eventType, setEventType] = useState<EventType>('umum');
  const [hijriOffset, setHijriOffset] = useState<HijriOffset>(() => {
    const raw = readString(STORAGE_HIJRI_OFFSET_KEY, '0');
    if (raw === '-1') return -1;
    if (raw === '1') return 1;
    return 0;
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [targetYear, setTargetYear] = useState<number>(2026);
  const [history, setHistory] = useState<SavedResultRecord[]>(loadHistory);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => setToast(message);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem(STORAGE_DARK_KEY, String(darkMode));
    } catch {
      // Abaikan ralat storan
    }
  }, [darkMode]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SINGLE_DOB_KEY, singleDob);
      localStorage.setItem(STORAGE_SINGLE_NAME_KEY, singleName);
      localStorage.setItem(STORAGE_MALE_DOB_KEY, maleDob);
      localStorage.setItem(STORAGE_MALE_NAME_KEY, maleName);
      localStorage.setItem(STORAGE_FEMALE_DOB_KEY, femaleDob);
      localStorage.setItem(STORAGE_FEMALE_NAME_KEY, femaleName);
      localStorage.setItem(STORAGE_HIJRI_OFFSET_KEY, String(hijriOffset));
    } catch {
      // Abaikan ralat storan
    }
  }, [singleDob, singleName, maleDob, maleName, femaleDob, femaleName, hijriOffset]);

  const singleParts = useMemo(
    () => parseBirthDate(singleDob) ?? parseBirthDate(DEFAULT_MALE_DOB)!,
    [singleDob],
  );
  const maleParts = useMemo(
    () => parseBirthDate(maleDob) ?? parseBirthDate(DEFAULT_MALE_DOB)!,
    [maleDob],
  );
  const femaleParts = useMemo(
    () => parseBirthDate(femaleDob) ?? parseBirthDate(DEFAULT_FEMALE_DOB)!,
    [femaleDob],
  );

  const singlePyramid = useMemo(
    () =>
      calculatePyramid(singleParts.day, singleParts.month, singleParts.year),
    [singleParts],
  );

  const navigate = (next: AppView) => {
    setView(next);
    setFormError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitHome = () => {
    if (mode === 'seorang') {
      if (!parseBirthDate(singleDob)) {
        setFormError('Sila masukkan tarikh lahir yang sah.');
        return;
      }
    } else if (mode === 'pasangan') {
      if (!parseBirthDate(maleDob) || !parseBirthDate(femaleDob)) {
        setFormError('Sila masukkan kedua-dua tarikh lahir yang sah.');
        return;
      }
    } else {
      if (!parseBirthDate(eventDate)) {
        setFormError('Sila masukkan tarikh peristiwa yang sah.');
        return;
      }
    }
    setFormError(null);
    navigate('result');
  };

  const handleSaveResult = () => {
    let record: SavedResultRecord;
    if (mode === 'seorang') {
      const label = singleName.trim() || `Profil ${singleParts.formatted}`;
      record = {
        id: `${Date.now()}`,
        mode: 'seorang',
        label,
        sublabel: `${singleParts.formatted} · Asas ${singlePyramid.O} (${singlePyramid.elemen})`,
        createdAt: new Date().toISOString(),
        singleName: singleName.trim(),
        singleDob: singleParts.iso,
      };
    } else if (mode === 'pasangan') {
      const mLabel = maleName.trim() || maleParts.formatted;
      const fLabel = femaleName.trim() || femaleParts.formatted;
      const couple = calculateCoupleAnalysis(
        {
          name: maleName,
          dob: maleParts.iso,
          day: maleParts.day,
          month: maleParts.month,
          year: maleParts.year,
        },
        {
          name: femaleName,
          dob: femaleParts.iso,
          day: femaleParts.day,
          month: femaleParts.month,
          year: femaleParts.year,
        },
      );
      record = {
        id: `${Date.now()}`,
        mode: 'pasangan',
        label: `${mLabel} & ${fLabel}`,
        sublabel: `Pasangan · ${couple.primbon?.hasil.nama ?? 'Keserasian'} · Asas ${couple.metafizik.gabunganAsas}`,
        createdAt: new Date().toISOString(),
        maleName: maleName.trim(),
        maleDob: maleParts.iso,
        femaleName: femaleName.trim(),
        femaleDob: femaleParts.iso,
      };
    } else {
      const ev = evaluatePeristiwa(eventDate, eventType, hijriOffset);
      record = {
        id: `${Date.now()}`,
        mode: 'peristiwa',
        label: `${ev.eventOption.shortLabel} · ${ev.tarikhPendek}`,
        sublabel: `${ev.hijri.formatted} · ${ev.weton.hari} ${ev.weton.pasaran} · ${ev.statusKeseluruhan.label}`,
        createdAt: new Date().toISOString(),
        eventDate: ev.isoDate,
        eventType: ev.eventType,
        hijriOffset: ev.hijri.offsetDays,
      };
    }

    const filtered = history.filter(
      (item) => !(item.mode === record.mode && item.label === record.label && item.sublabel === record.sublabel),
    );
    const updated = [record, ...filtered].slice(0, 12);
    setHistory(updated);
    try {
      localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(updated));
    } catch {
      // Abaikan ralat storan
    }
    showToast('Hasil berjaya disimpan pada peranti.');
  };

  const handleLoadRecord = (rec: SavedResultRecord) => {
    setMode(rec.mode);
    if (rec.mode === 'seorang') {
      if (rec.singleName !== undefined) setSingleName(rec.singleName);
      if (rec.singleDob && parseBirthDate(rec.singleDob)) {
        setSingleDob(rec.singleDob);
      }
    } else if (rec.mode === 'pasangan') {
      if (rec.maleName !== undefined) setMaleName(rec.maleName);
      if (rec.maleDob && parseBirthDate(rec.maleDob)) setMaleDob(rec.maleDob);
      if (rec.femaleName !== undefined) setFemaleName(rec.femaleName);
      if (rec.femaleDob && parseBirthDate(rec.femaleDob)) {
        setFemaleDob(rec.femaleDob);
      }
    } else {
      if (rec.eventDate && parseBirthDate(rec.eventDate)) {
        setEventDate(rec.eventDate);
      }
      if (rec.eventType) setEventType(rec.eventType);
      if (rec.hijriOffset !== undefined) setHijriOffset(rec.hijriOffset);
    }
    navigate('result');
    showToast(`Rekod ${rec.label} dimuatkan.`);
  };

  const handleDeleteRecord = (id: string) => {
    const updated = history.filter((item) => item.id !== id);
    setHistory(updated);
    try {
      localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(updated));
    } catch {
      // Abaikan ralat storan
    }
    showToast('Rekod dipadam.');
  };

  const handleShareSummary = async () => {
    let text = '';
    if (mode === 'seorang') {
      const statusWang = getStatusWang(singlePyramid.R);
      const matrix = calculateMatrixDestiny(
        singleParts.day,
        singleParts.month,
        singleParts.year,
      );
      const weton = getWeton(singleParts.iso);
      const zodiac = getFullZodiacProfile(
        singleParts.day,
        singleParts.month,
        singleParts.year,
      );
      text = [
        `Intipati — ${singleName.trim() || 'Ringkasan Profil'}`,
        `Tarikh Lahir: ${singleParts.formatted}`,
        `Metafizik: Asas ${singlePyramid.O} (${singlePyramid.elemen}) · R=${singlePyramid.R} (${statusWang.tajuk})`,
        weton
          ? `Primbon: ${weton.hari} ${weton.pasaran} · Neptu ${weton.neptuJumlah}`
          : '',
        `Matrix Destiny: E=${matrix.E} (${getArcanaInfo(matrix.E).nama_melayu}) · ❤️ O=${matrix.O} · $ P=${matrix.P}`,
        `Ekor Karma: ${matrix.karmicTailCode}`,
        `Zodiak: ${zodiac.barat.nama}${zodiac.cusp ? ` (Hibrid ${zodiac.cusp.label_pendek})` : ''} · Cina: ${zodiac.cina.entry.nama} (${zodiac.cina.elemenTahun})`,
      ]
        .filter(Boolean)
        .join('\n');
    } else if (mode === 'pasangan') {
      const couple = calculateCoupleAnalysis(
        {
          name: maleName,
          dob: maleParts.iso,
          day: maleParts.day,
          month: maleParts.month,
          year: maleParts.year,
        },
        {
          name: femaleName,
          dob: femaleParts.iso,
          day: femaleParts.day,
          month: femaleParts.month,
          year: femaleParts.year,
        },
      );
      const coupleZodiac = evaluateZodiacCompatibility(maleParts, femaleParts);
      text = [
        `Intipati — Keserasian Pasangan`,
        `${maleName.trim() || 'Lelaki'} (${maleParts.formatted}) & ${femaleName.trim() || 'Perempuan'} (${femaleParts.formatted})`,
        couple.primbon
          ? `Primbon: ${couple.primbon.hasil.nama} — ${couple.primbon.hasil.maksud}`
          : '',
        `Metafizik: Gabungan Asas ${couple.metafizik.gabunganAsas} · Elemen ${couple.metafizik.elemenSynergy.hubungan}`,
        `Matrix Destiny: Watak ${couple.matrix.titikWatak} · Hubungan ${couple.matrix.titikHubungan} · Material ${couple.matrix.titikMaterial}`,
        `Zodiak: Barat (${coupleZodiac.statusBarat}) · Cina (${coupleZodiac.statusCina})`,
      ]
        .filter(Boolean)
        .join('\n');
    } else {
      const ev = evaluatePeristiwa(eventDate, eventType, hijriOffset);
      text = [
        `Intipati — Semakan Peristiwa (${ev.eventOption.label})`,
        `Tarikh Masihi: ${ev.tarikhMasihiPenuh}`,
        `Tarikh Hijri (Malaysia): ${ev.hijri.formatted}`,
        `Weton Jawa: ${ev.weton.hari} ${ev.weton.pasaran} (Neptu ${ev.weton.neptuJumlah})`,
        `Status Tarikh: ${ev.statusKeseluruhan.label}`,
        `Pati Rahsia: ${ev.patiRahsia.statusHijri.label} · Rijalul Ghaib di ${ev.patiRahsia.rijalulGhaib.arah}`,
        `Fengshui Hari: ${ev.fengshui.haiwanHari.nama} (${ev.fengshui.elemenHari} ${ev.fengshui.polaritiHari}) · Arah Tuah: ${ev.fengshui.arahTuah}`,
      ].join('\n');
    }

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        showToast('Ringkasan disalin ke papan keratan.');
      } else {
        showToast('Fungsi salin tidak disokong pada pelayar ini.');
      }
    } catch {
      showToast('Gagal menyalin ringkasan.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream dark:bg-slate-950 text-charcoal dark:text-slate-100 transition-colors">
      {/* Bar Atas Minimalis */}
      <header className="no-print sticky top-0 z-30 h-14 bg-cream/85 dark:bg-slate-950/85 backdrop-blur-md border-b border-slate-200/70 dark:border-slate-800/80 pt-safe">
        <div className="max-w-3xl mx-auto px-4 h-full flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex items-center gap-2 text-left group"
          >
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-lavender-500 to-indigo-400 text-white flex items-center justify-center shadow-sm">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white group-hover:text-lavender-600 dark:group-hover:text-lavender-300 transition-colors">
              Intipati
            </span>
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? 'Tukar ke mod cerah' : 'Tukar ke mod gelap'}
              className="min-h-[40px] min-w-[40px] rounded-2xl flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-peach-300" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Buka menu navigasi"
              className="min-h-[40px] min-w-[40px] rounded-2xl flex items-center justify-center text-slate-800 dark:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Panel Sisi Kanan */}
      <SideDrawer
        open={drawerOpen}
        activeView={view}
        darkMode={darkMode}
        onClose={() => setDrawerOpen(false)}
        onNavigate={navigate}
        onToggleDark={() => setDarkMode((prev) => !prev)}
      />

      {/* Kandungan Utama */}
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 pt-4 pb-12 print-container">
        {view !== 'home' && view !== 'result' && (
          <div className="no-print mb-3">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-full bg-white/80 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Kembali ke Menu Utama
            </button>
          </div>
        )}

        {view === 'home' && (
          <HomeLanding
            mode={mode}
            singleName={singleName}
            singleDob={singleDob}
            maleName={maleName}
            maleDob={maleDob}
            femaleName={femaleName}
            femaleDob={femaleDob}
            eventDate={eventDate}
            eventType={eventType}
            hijriOffset={hijriOffset}
            error={formError}
            history={history}
            onChangeMode={(nextMode) => {
              setMode(nextMode);
              setFormError(null);
            }}
            onChangeSingleName={setSingleName}
            onChangeSingleDob={setSingleDob}
            onChangeMaleName={setMaleName}
            onChangeMaleDob={setMaleDob}
            onChangeFemaleName={setFemaleName}
            onChangeFemaleDob={setFemaleDob}
            onChangeEventDate={setEventDate}
            onChangeEventType={setEventType}
            onSubmit={handleSubmitHome}
            onLoadRecord={handleLoadRecord}
            onDeleteRecord={handleDeleteRecord}
          />
        )}

        {view === 'result' && mode === 'peristiwa' && (
          <PeristiwaResultView
            eventDate={eventDate}
            eventType={eventType}
            hijriOffset={hijriOffset}
            onChangeEventDate={setEventDate}
            onChangeEventType={setEventType}
            onChangeHijriOffset={setHijriOffset}
            onEditDates={() => navigate('home')}
            onSaveResult={handleSaveResult}
            onShareSummary={handleShareSummary}
            onOpenModule={navigate}
          />
        )}

        {view === 'result' && mode !== 'peristiwa' && (
          <UnifiedResultView
            mode={mode}
            single={{ name: singleName, parts: singleParts }}
            male={{ name: maleName, parts: maleParts }}
            female={{ name: femaleName, parts: femaleParts }}
            targetYear={targetYear}
            onEditDates={() => navigate('home')}
            onSaveResult={handleSaveResult}
            onShareSummary={handleShareSummary}
            onOpenModule={navigate}
            onToast={showToast}
          />
        )}

        {view === 'primbon' && <PrimbonSection birthIso={singleParts.iso} />}

        {view === 'matrix' && (
          <MatrixDestinySection
            day={singleParts.day}
            month={singleParts.month}
            year={singleParts.year}
            onToast={showToast}
          />
        )}

        {view === 'pati' && <PatiRahsiaSection defaultName={singleName} />}

        {view === 'metafizik' && (
          <MetafizikModule
            birthParts={singleParts}
            pyramid={singlePyramid}
            targetYear={targetYear}
            onChangeDob={setSingleDob}
            onChangeYear={setTargetYear}
          />
        )}

        {view === 'zodiak' && (
          <ZodiakSection
            birthParts={singleParts}
            onChangeDob={setSingleDob}
          />
        )}

        {view === 'perpustakaan' && <PerpustakaanSection />}

        {/* Nota Penafian */}
        <footer className="mt-10 pt-5 border-t border-slate-200/70 dark:border-slate-800 text-center">
          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed max-w-xl mx-auto">
            Penafian: Semua tafsiran Metafizik Pernomboran, Primbon Nusantara, Matrix Destiny, Kitab Pati Rahsia dan Zodiak di dalam aplikasi ini disediakan sebagai panduan refleksi potensi diri, rujukan budaya dan bacaan sahaja — bukan ketentuan mutlak.
          </p>
        </footer>
      </main>

      {/* Pemberitahuan Ringkas (Toast) */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl bg-slate-900 dark:bg-lavender-500 text-white text-xs font-semibold shadow-lg whitespace-nowrap animate-fade-in"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
