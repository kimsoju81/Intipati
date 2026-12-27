import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Calculator,
  Calendar,
  Clock,
  Globe2,
  Heart,
  Maximize2,
  Search,
  ShieldAlert,
} from 'lucide-react';
import {
  calculateAbjad,
  calculateBuruj,
  calculateRasi,
  evaluatePatiCouple,
  getKetikaBintangTujuh,
  getWorldlyYearForecast,
  HIJRI_MONTH_DAYS,
  patiRahsiaData,
  PENAFIAN_KITAB,
  TRADITIONAL_REMEDIES_AND_TABOOS,
  VERIFIED_PRAYERS,
  type NamaHari,
} from '../utils/patiRahsia';
import { cacheArchiveData } from '../utils/indexedDb';
import { WafakModal } from './WafakModal';

interface PatiRahsiaSectionProps {
  defaultName?: string;
  defaultDob?: string;
}

type PatiTab = 'asas' | 'jodoh' | 'tahunan' | 'doa';
type DoaKategoriFilter = 'Semua' | 'Harian' | 'Khas' | 'Tarikh' | 'Bulan' | 'Tahun' | 'Hari';

const DOA_FILTERS: DoaKategoriFilter[] = [
  'Semua',
  'Harian',
  'Khas',
  'Tarikh',
  'Bulan',
  'Tahun',
  'Hari',
];

function parseIsoDob(iso: string): { day: number; month: number; year: number } {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec((iso || '').trim());
  if (!match) return { day: 27, month: 9, year: 1997 };
  return {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3]),
  };
}

const HARI_OPTIONS: NamaHari[] = [
  'Ahad',
  'Isnin',
  'Selasa',
  'Rabu',
  'Khamis',
  'Jumaat',
  'Sabtu',
];

export function PatiRahsiaSection({
  defaultName = '',
  defaultDob = '1997-09-27',
}: PatiRahsiaSectionProps) {
  const [activeTab, setActiveTab] = useState<PatiTab>('asas');
  const [userName, setUserName] = useState(defaultName || 'Ahmad');
  const [motherName, setMotherName] = useState('Fatimah');
  const [partnerName, setPartnerName] = useState('');
  const [selectedHari, setSelectedHari] = useState<NamaHari>(() => {
    const idx = new Date().getDay();
    return HARI_OPTIONS[idx] ?? 'Ahad';
  });
  const [searchBab, setSearchBab] = useState('');
  const [showAbjadTable, setShowAbjadTable] = useState(false);
  const [activeWafak, setActiveWafak] = useState<
    (typeof patiRahsiaData.wafak_jadual)[number] | null
  >(null);

  // Jodoh (Kitab) state
  const [coupleUserName, setCoupleUserName] = useState(defaultName || '');
  const [coupleUserDob, setCoupleUserDob] = useState(defaultDob);
  const [couplePartnerName, setCouplePartnerName] = useState('');
  const [couplePartnerDob, setCouplePartnerDob] = useState('1998-05-14');

  // Ramalan Tahun (Al-Hakim Danial) state
  const [forecastYear, setForecastYear] = useState(2026);
  const [overrideDayIndex, setOverrideDayIndex] = useState<number | undefined>(
    undefined,
  );

  // Doa & Pantang state
  const [doaKategori, setDoaKategori] = useState<DoaKategoriFilter>('Semua');

  useEffect(() => {
    void cacheArchiveData('pati_rahsia_v1', patiRahsiaData);
  }, []);

  const userCalc = useMemo(() => calculateAbjad(userName), [userName]);
  const motherCalc = useMemo(() => calculateAbjad(motherName), [motherName]);
  const partnerCalc = useMemo(() => calculateAbjad(partnerName), [partnerName]);
  const buruj = useMemo(
    () => calculateBuruj(userCalc.jumlah, motherCalc.jumlah),
    [userCalc.jumlah, motherCalc.jumlah],
  );
  const rasi = useMemo(
    () =>
      partnerName.trim()
        ? calculateRasi(userCalc.jumlah, partnerCalc.jumlah)
        : null,
    [userCalc.jumlah, partnerCalc.jumlah, partnerName],
  );
  const ketikaList = useMemo(
    () => getKetikaBintangTujuh(selectedHari),
    [selectedHari],
  );
  const khadamHari = patiRahsiaData.khadam_hari.find((k) => k.hari === selectedHari);

  const filteredBab = useMemo(() => {
    const q = searchBab.trim().toLowerCase();
    if (!q) return patiRahsiaData.rujukan_bab;
    return patiRahsiaData.rujukan_bab.filter(
      (b) =>
        b.tajuk.toLowerCase().includes(q) ||
        b.terjemahan.toLowerCase().includes(q) ||
        b.huraian.toLowerCase().includes(q),
    );
  }, [searchBab]);

  const coupleResult = useMemo(
    () =>
      evaluatePatiCouple({
        userName: coupleUserName,
        userDob: parseIsoDob(coupleUserDob),
        partnerName: couplePartnerName,
        partnerDob: parseIsoDob(couplePartnerDob),
      }),
    [coupleUserName, coupleUserDob, couplePartnerName, couplePartnerDob],
  );

  const yearlyForecast = useMemo(
    () => getWorldlyYearForecast(forecastYear, overrideDayIndex),
    [forecastYear, overrideDayIndex],
  );

  const filteredPrayers = useMemo(() => {
    if (doaKategori === 'Semua') return VERIFIED_PRAYERS;
    return VERIFIED_PRAYERS.filter((p) => p.kategori === doaKategori);
  }, [doaKategori]);

  const filteredRemedies = useMemo(() => {
    if (doaKategori === 'Semua') return TRADITIONAL_REMEDIES_AND_TABOOS;
    return TRADITIONAL_REMEDIES_AND_TABOOS.filter((r) => r.kategori === doaKategori);
  }, [doaKategori]);

  const showHijriMonths =
    doaKategori === 'Semua' || doaKategori === 'Bulan' || doaKategori === 'Tarikh';

  return (
    <div className="space-y-4">
      {/* Kepala Modul */}
      <div className="rounded-2xl bg-navy-900 text-white p-4">
        <p className="text-[11px] uppercase tracking-wider text-gold-300 font-semibold">
          Arkib & Kalkulator Klasik
        </p>
        <h2 className="text-xl font-bold tracking-tight mt-0.5">
          Kitab Pati Rahsia
        </h2>
        <p className="text-xs text-slate-300 mt-1">
          {patiRahsiaData.metadata.pengarang} · Suntingan {patiRahsiaData.metadata.penyunting}
        </p>
        <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
          {patiRahsiaData.metadata.nota_ilmu}
        </p>
      </div>

      {/* Sub-Tab Navigasi Pati Rahsia */}
      <div
        role="tablist"
        aria-label="Bahagian Kitab Pati Rahsia"
        className="flex gap-1.5 overflow-x-auto no-scrollbar rounded-2xl bg-slate-100 p-1.5 border border-slate-200 no-print"
      >
        {(
          [
            { id: 'asas', label: 'Asas & Wafak', Icon: Calculator },
            { id: 'jodoh', label: 'Jodoh (Kitab)', Icon: Heart },
            { id: 'tahunan', label: 'Ramalan Tahun', Icon: Globe2 },
            { id: 'doa', label: 'Doa & Pantang', Icon: ShieldAlert },
          ] as const
        ).map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(id)}
              className={`shrink-0 flex-1 min-h-[40px] px-3 rounded-xl text-xs font-bold transition-colors whitespace-nowrap flex items-center justify-center gap-1.5 ${
                isActive
                  ? 'bg-navy-900 text-amber-300 shadow-xs'
                  : 'text-slate-600 hover:text-navy-900 hover:bg-white/60'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {activeTab === 'asas' && (
        <>
      {/* Kalkulator Abjad Hijaiyah & Buruj */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3 print-break-avoid">
        <div className="flex items-center gap-2">
          <Calculator className="w-4 h-4 text-gold-600" />
          <h3 className="text-sm font-bold text-navy-900">
            Kiraan Nama Abjad Hijaiyah & Buruj
          </h3>
        </div>
        <p className="text-xs text-slate-500">
          Masukkan nama dalam tulisan Arab/Jawi atau Rumi (padanan huruf klasik ms. 142–143).
        </p>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold text-navy-900 block mb-1">
              Nama Anda (Rumi / Arab)
            </label>
            <input
              type="text"
              dir="auto"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Contoh: Ahmad atau أحمد"
              className="w-full min-h-[44px] rounded-xl border border-slate-200 px-3 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-400"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-navy-900 block mb-1">
              Nama Ibu (Rumi / Arab)
            </label>
            <input
              type="text"
              dir="auto"
              value={motherName}
              onChange={(e) => setMotherName(e.target.value)}
              placeholder="Contoh: Fatimah atau فاطمة"
              className="w-full min-h-[44px] rounded-xl border border-slate-200 px-3 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-400"
            />
          </div>
        </div>

        {/* Hasil Jumlah & Buruj */}
        <div className="grid grid-cols-3 gap-2 pt-1">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-center">
            <span className="text-[10px] uppercase text-slate-500 font-semibold block">
              Nilai Nama
            </span>
            <span className="text-lg font-extrabold text-navy-900 tabular-nums">
              {userCalc.jumlah}
            </span>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-center">
            <span className="text-[10px] uppercase text-slate-500 font-semibold block">
              Nilai Ibu
            </span>
            <span className="text-lg font-extrabold text-navy-900 tabular-nums">
              {motherCalc.jumlah}
            </span>
          </div>
          <div className="rounded-xl bg-gold-50 border border-gold-300 p-2.5 text-center">
            <span className="text-[10px] uppercase text-gold-600 font-semibold block">
              Jumlah
            </span>
            <span className="text-lg font-extrabold text-navy-900 tabular-nums">
              {userCalc.jumlah + motherCalc.jumlah}
            </span>
          </div>
        </div>

        {buruj && (
          <div className="rounded-xl bg-navy-900 text-white p-3.5 space-y-1.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-gold-300 font-semibold">
                  Buruj & Tabiat (Baki {buruj.baki} bahagi 12)
                </p>
                <p className="text-base font-bold mt-0.5">
                  {buruj.info.buruj}{' '}
                  <span className="font-arabic text-gold-300 text-lg ml-1" dir="rtl">
                    {buruj.info.arab}
                  </span>
                </p>
              </div>
              <div className="text-right text-xs text-slate-300 shrink-0">
                <p>{buruj.info.bintang}</p>
                <p className="font-semibold text-gold-300">{buruj.info.tabiat}</p>
              </div>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed">
              {buruj.info.huraian}
            </p>
          </div>
        )}

        {/* Pecahan Huruf Ringkas */}
        {userCalc.pecahan.length > 0 && (
          <div className="pt-1">
            <p className="text-[11px] font-semibold text-slate-500 mb-1.5">
              Pecahan huruf nama anda:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {userCalc.pecahan.map((item, idx) => (
                <div
                  key={`${item.hurufAsal}-${idx}`}
                  className="px-2 py-1 rounded-lg bg-slate-50 border border-slate-200 text-xs flex items-center gap-1 tabular-nums"
                >
                  <span className="font-semibold text-navy-900">{item.hurufAsal}</span>
                  <span className="font-arabic text-slate-500 text-sm" dir="rtl">
                    {item.hurufPadanan}
                  </span>
                  <span className="text-gold-600 font-bold">{item.nilai}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Semakan Rasi Pasangan (Pilihan) */}
        <div className="border-t border-slate-100 pt-3 space-y-2">
          <label className="text-xs font-semibold text-navy-900 block">
            Semakan Rasi Pasangan (Pilihan — Baki 8 & 9, ms. 179)
          </label>
          <input
            type="text"
            dir="auto"
            value={partnerName}
            onChange={(e) => setPartnerName(e.target.value)}
            placeholder="Masukkan nama pasangan untuk semakan rasi..."
            className="w-full min-h-[44px] rounded-xl border border-slate-200 px-3 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-400"
          />
          {rasi && (
            <div className="grid gap-2 sm:grid-cols-2 pt-1">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                  Aturan Baki 8 (Jumlah + 7 = {rasi.totalDenganTujuh})
                </p>
                <p className="text-sm font-bold text-navy-900 mt-0.5 tabular-nums">
                  Baki {rasi.baki8}: {rasi.info8.status}
                </p>
                <p className="text-xs text-slate-600 mt-1">{rasi.info8.huraian}</p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                  Aturan Baki 9 (Jumlah = {rasi.total})
                </p>
                <p className="text-sm font-bold text-navy-900 mt-0.5 tabular-nums">
                  Baki {rasi.baki9}: {rasi.info9.status}
                </p>
                <p className="text-xs text-slate-600 mt-1">{rasi.info9.huraian}</p>
              </div>
            </div>
          )}
        </div>

        {/* Toggle Jadual Nilai Abjad */}
        <button
          type="button"
          onClick={() => setShowAbjadTable((v) => !v)}
          className="text-xs font-semibold text-navy-900 underline underline-offset-4 hover:text-gold-600"
        >
          {showAbjadTable ? 'Sembunyikan Jadual Nilai Abjad' : 'Lihat Jadual Penuh 28 Huruf Hijaiyah & 7 Huruf Jawi'}
        </button>

        {showAbjadTable && (
          <div className="space-y-3 pt-1">
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5" dir="rtl">
              {patiRahsiaData.abjad_hijaiyah.map((item) => (
                <div
                  key={item.huruf}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-2 text-center"
                >
                  <div className="font-arabic text-xl text-navy-900 leading-none">
                    {item.huruf}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-1" dir="ltr">
                    {item.nama}
                  </div>
                  <div className="text-xs font-bold text-gold-600 tabular-nums" dir="ltr">
                    {item.nilai}
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-3 text-xs text-slate-700">
              <p className="font-semibold text-navy-900">Catatan Huruf Jawi Melayu</p>
              <p className="mt-1 leading-relaxed">{patiRahsiaData.huruf_jawi_melayu.nota}</p>
            </div>
          </div>
        )}
      </div>

      {/* Ketika Bintang Tujuh */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3 print-break-avoid">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-gold-600" />
            <h3 className="text-sm font-bold text-navy-900">
              Ketika Bintang Tujuh (12 Jam Siang)
            </h3>
          </div>
        </div>

        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {HARI_OPTIONS.map((hari) => (
            <button
              key={hari}
              type="button"
              onClick={() => setSelectedHari(hari)}
              className={`shrink-0 min-h-[38px] px-3 rounded-lg text-xs font-semibold border whitespace-nowrap ${
                selectedHari === hari
                  ? 'bg-navy-900 text-gold-300 border-navy-900'
                  : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              {hari}
            </button>
          ))}
        </div>

        {khadamHari && (
          <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 flex items-center justify-between text-xs">
            <span className="text-slate-600">
              Rujukan Khadam Hari {khadamHari.hari} ({khadamHari.bintang}):
            </span>
            <span className="font-semibold text-navy-900 flex items-center gap-2">
              {khadamHari.transliterasi}
              <span className="font-arabic text-base text-navy-900" dir="rtl">
                {khadamHari.khadam_arab}
              </span>
            </span>
          </div>
        )}

        <div className="divide-y divide-slate-100">
          {ketikaList.map((slot) => (
            <div key={slot.jamKe} className="py-2 flex items-start justify-between gap-3 text-xs">
              <div className="min-w-0">
                <p className="font-semibold text-navy-900 tabular-nums">
                  Jam {slot.jamKe} · {slot.masa}
                </p>
                <p className="text-slate-500 mt-0.5">{slot.huraian}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-bold text-navy-900">{slot.nama}</p>
                <p className="font-arabic text-sm text-gold-600 leading-none" dir="rtl">
                  {slot.arab}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Jadual Wafak & Rajah Klasik */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-navy-900">
            Koleksi Wafak & Rajah Klasik
          </h3>
          <span className="text-[11px] text-slate-500">Tekan untuk zum</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {patiRahsiaData.wafak_jadual.map((wafak) => {
            const isArabic = wafak.sel.some((row) =>
              row.some((cell) => /[\u0600-\u06FF]/.test(cell)),
            );
            return (
              <button
                key={wafak.id}
                type="button"
                onClick={() => setActiveWafak(wafak)}
                className="text-left rounded-xl border border-slate-200 bg-slate-50/70 p-3 hover:border-gold-400 transition-colors flex flex-col gap-2"
              >
                <div className="flex items-start justify-between gap-2 w-full">
                  <div>
                    <p className="text-xs font-bold text-navy-900">{wafak.tajuk}</p>
                    <p className="text-[11px] text-slate-500">{wafak.rujukan}</p>
                  </div>
                  <Maximize2 className="w-3.5 h-3.5 text-gold-600 shrink-0 mt-0.5" />
                </div>
                <div className="w-full overflow-hidden">
                  <table
                    dir={isArabic ? 'rtl' : 'ltr'}
                    className="w-full border-collapse table-fixed"
                  >
                    <tbody>
                      {wafak.sel.slice(0, 3).map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.slice(0, 4).map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`border border-slate-300 bg-white text-center py-1 text-[11px] text-navy-900 ${
                                isArabic ? 'font-arabic text-xs' : 'font-semibold tabular-nums'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-[11px] text-slate-500 line-clamp-2">{wafak.catatan}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Arkib Bab Rujukan (Teks Arab Asli RTL + Terjemahan Melayu) */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-gold-600" />
          <h3 className="text-sm font-bold text-navy-900">
            Arkib Bab Pilihan (Arab RTL & Terjemahan Melayu)
          </h3>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchBab}
            onChange={(e) => setSearchBab(e.target.value)}
            placeholder="Cari tajuk bab, ayat atau topik..."
            className="w-full min-h-[44px] pl-9 pr-3 rounded-xl border border-slate-200 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-400"
          />
        </div>

        <div className="space-y-3">
          {filteredBab.map((bab) => (
            <article
              key={bab.id}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-2 print-break-avoid"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="text-sm font-bold text-navy-900">{bab.tajuk}</h4>
                <span className="text-[11px] text-slate-500 shrink-0">{bab.rujukan}</span>
              </div>
              <p
                dir="rtl"
                lang="ar"
                className="font-arabic text-xl text-navy-900 bg-white border border-slate-200 rounded-lg px-3 py-2 text-right"
              >
                {bab.arab}
              </p>
              <p className="text-xs italic text-slate-700 leading-relaxed">
                “{bab.terjemahan}”
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">{bab.huraian}</p>
            </article>
          ))}
        </div>

        <p className="text-[11px] text-slate-500 leading-relaxed pt-1 border-t border-slate-100">
          {patiRahsiaData.hari_cahaya_nota}
        </p>
      </div>
        </>
      )}

      {/* SUB-TAB 2: JODOH (KITAB) */}
      {activeTab === 'jodoh' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3 print-break-avoid">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-navy-900 flex items-center gap-1.5">
                  <Heart className="w-4 h-4 text-rose-500" />
                  Keserasian Jodoh Mengikut Kitab Pati Rahsia
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Gabungan Abjad Hijaiyah / Rasi 8 &amp; 9 (ms. 179) bersama padanan Buruj &amp; Unsur tarikh lahir.
                </p>
              </div>
              <span
                className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${
                  coupleResult.method === 'abjad_dan_tarikh'
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : 'bg-amber-50 text-amber-800 border-amber-200'
                }`}
              >
                {coupleResult.methodLabel}
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Pihak Pertama (Anda)
                </p>
                <div>
                  <label className="text-xs font-semibold text-navy-900 block mb-1">
                    Nama (Rumi / Arab / Jawi — pilihan)
                  </label>
                  <input
                    type="text"
                    dir="auto"
                    value={coupleUserName}
                    onChange={(e) => setCoupleUserName(e.target.value)}
                    placeholder="Contoh: Aiman atau أيمن"
                    className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-white px-3 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-navy-900 block mb-1">
                    Tarikh Lahir
                  </label>
                  <input
                    type="date"
                    value={coupleUserDob}
                    onChange={(e) => setCoupleUserDob(e.target.value)}
                    className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-white px-3 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Pihak Kedua (Pasangan)
                </p>
                <div>
                  <label className="text-xs font-semibold text-navy-900 block mb-1">
                    Nama (Rumi / Arab / Jawi — pilihan)
                  </label>
                  <input
                    type="text"
                    dir="auto"
                    value={couplePartnerName}
                    onChange={(e) => setCouplePartnerName(e.target.value)}
                    placeholder="Contoh: Nurul atau نورول"
                    className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-white px-3 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-navy-900 block mb-1">
                    Tarikh Lahir
                  </label>
                  <input
                    type="date"
                    value={couplePartnerDob}
                    onChange={(e) => setCouplePartnerDob(e.target.value)}
                    className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-white px-3 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>
              </div>
            </div>

            {coupleResult.method === 'tarikh_sahaja' && (
              <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
                Masukkan kedua-dua nama untuk mengaktifkan kiraan Rasi 8 &amp; 9 melalui nilai Abjad Hijaiyah (ms. 143 &amp; 179).
              </p>
            )}
          </div>

          {/* Keputusan Skor & Status */}
          <div className="rounded-2xl bg-navy-900 text-white p-4 space-y-3 print-break-avoid">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-amber-300 font-semibold">
                  Skor Keserasian Tradisional
                </p>
                <p className="text-xl font-bold mt-0.5">{coupleResult.status}</p>
                <p className="text-xs text-slate-300 mt-0.5">
                  Kaedah: {coupleResult.methodLabel}
                </p>
              </div>
              <div className="text-right shrink-0">
                <span className="text-4xl font-extrabold text-amber-300 tabular-nums leading-none">
                  {coupleResult.skor}%
                </span>
              </div>
            </div>

            <div className="w-full h-2.5 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-amber-400 transition-all duration-300"
                style={{ width: `${coupleResult.skor}%` }}
              />
            </div>

            <p className="text-xs text-slate-200 leading-relaxed">
              {coupleResult.ringkasan}
            </p>
          </div>

          {/* Padanan Buruj & Unsur */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-1.5">
              <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                Pihak Pertama
              </p>
              <p className="text-base font-bold text-navy-900 flex items-center justify-between gap-2">
                <span>{coupleResult.userBuruj.buruj}</span>
                <span className="font-arabic text-amber-700 text-lg" dir="rtl" lang="ar">
                  {coupleResult.userBuruj.arab}
                </span>
              </p>
              <p className="text-xs text-slate-600">
                Bintang: <span className="font-semibold text-navy-900">{coupleResult.userBuruj.bintang}</span> · Unsur:{' '}
                <span className="font-semibold text-amber-700">{coupleResult.userUnsur}</span>
              </p>
              <p className="text-[11px] text-slate-500">
                Tabiat: {coupleResult.userBuruj.tabiat}
                {coupleResult.userAbjad ? ` · Nilai Abjad: ${coupleResult.userAbjad.jumlah}` : ''}
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-1.5">
              <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                Pihak Kedua
              </p>
              <p className="text-base font-bold text-navy-900 flex items-center justify-between gap-2">
                <span>{coupleResult.partnerBuruj.buruj}</span>
                <span className="font-arabic text-amber-700 text-lg" dir="rtl" lang="ar">
                  {coupleResult.partnerBuruj.arab}
                </span>
              </p>
              <p className="text-xs text-slate-600">
                Bintang: <span className="font-semibold text-navy-900">{coupleResult.partnerBuruj.bintang}</span> · Unsur:{' '}
                <span className="font-semibold text-amber-700">{coupleResult.partnerUnsur}</span>
              </p>
              <p className="text-[11px] text-slate-500">
                Tabiat: {coupleResult.partnerBuruj.tabiat}
                {coupleResult.partnerAbjad ? ` · Nilai Abjad: ${coupleResult.partnerAbjad.jumlah}` : ''}
              </p>
            </div>
          </div>

          {/* Rasi 8 & 9 jika nama dimasukkan */}
          {coupleResult.rasi && (
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
                <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                  Aturan Rasi 8 (Jumlah + 7 = {coupleResult.rasi.totalDenganTujuh})
                </p>
                <p className="text-sm font-bold text-navy-900 tabular-nums">
                  Baki {coupleResult.rasi.baki8}: {coupleResult.rasi.info8.status}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {coupleResult.rasi.info8.huraian}
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
                <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                  Aturan Rasi 9 (Jumlah = {coupleResult.rasi.total})
                </p>
                <p className="text-sm font-bold text-navy-900 tabular-nums">
                  Baki {coupleResult.rasi.baki9}: {coupleResult.rasi.info9.status}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {coupleResult.rasi.info9.huraian}
                </p>
              </div>
            </div>
          )}

          {/* Kekuatan, Cabaran & Nasihat */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-3.5 space-y-1">
              <h4 className="text-xs font-bold uppercase tracking-wide text-emerald-900">
                Kekuatan Hubungan
              </h4>
              <p className="text-xs text-emerald-950/90 leading-relaxed">
                {coupleResult.kekuatan}
              </p>
            </div>
            <div className="rounded-2xl bg-rose-50/70 border border-rose-200 p-3.5 space-y-1">
              <h4 className="text-xs font-bold uppercase tracking-wide text-rose-900">
                Cabaran &amp; Perhatian
              </h4>
              <p className="text-xs text-rose-950/90 leading-relaxed">
                {coupleResult.cabaran}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 space-y-1">
            <h4 className="text-xs font-bold text-amber-950">Nasihat Keharmonian</h4>
            <p className="text-xs text-amber-950/90 leading-relaxed">
              {coupleResult.nasihat}
            </p>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: RAMALAN TAHUN (DUNIAWI — AL-HAKIM DANIAL) */}
      {activeTab === 'tahunan' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 flex items-start gap-2.5 text-xs text-amber-950">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <p className="leading-relaxed">{PENAFIAN_KITAB.ramalanDuniawi}</p>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-amber-600" />
              <h3 className="text-sm font-bold text-navy-900">
                Pilih Tahun &amp; Hari Permulaan Tahun
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {[2026, 2027].map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setForecastYear(yr)}
                  className={`min-h-[40px] px-4 rounded-xl text-xs font-bold border transition-colors tabular-nums ${
                    forecastYear === yr
                      ? 'bg-navy-900 text-amber-300 border-navy-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  Tahun {yr}
                </button>
              ))}
              <div className="flex items-center gap-1.5">
                <label htmlFor="pati-custom-year" className="text-xs text-slate-500">
                  Lain:
                </label>
                <input
                  id="pati-custom-year"
                  type="number"
                  min={1900}
                  max={2200}
                  value={forecastYear}
                  onChange={(e) => {
                    const parsed = Number(e.target.value);
                    if (Number.isFinite(parsed) && parsed >= 1000 && parsed <= 9999) {
                      setForecastYear(parsed);
                    }
                  }}
                  className="w-24 min-h-[40px] rounded-xl border border-slate-200 px-2.5 text-sm font-semibold text-navy-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="pati-day-override"
                className="text-xs font-semibold text-navy-900 block mb-1"
              >
                Hari Permulaan Tahun (Pilihan Manual)
              </label>
              <select
                id="pati-day-override"
                value={overrideDayIndex === undefined ? 'auto' : String(overrideDayIndex)}
                onChange={(e) => {
                  const val = e.target.value;
                  setOverrideDayIndex(val === 'auto' ? undefined : Number(val));
                }}
                className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-white px-3 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                <option value="auto">Automatik mengikut kalendar (1 Januari {forecastYear})</option>
                {HARI_OPTIONS.map((hari, idx) => (
                  <option key={hari} value={String(idx)}>
                    Hari {hari} (Tetapan Manual)
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Kad Utama Ramalan Duniawi */}
          <div className="rounded-2xl bg-navy-900 text-white p-4 space-y-2 print-break-avoid">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-amber-300 font-semibold">
                  Tahun {yearlyForecast.year} · Hari {yearlyForecast.forecast.hari}
                  {yearlyForecast.isManualOverride ? ' (Manual)' : ' (Kalendar)'}
                </p>
                <h4 className="text-lg font-bold mt-0.5">
                  Bintang {yearlyForecast.forecast.bintang}
                </h4>
                <p className="text-xs text-slate-300">
                  Buruj rujukan: {yearlyForecast.forecast.buruj}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-100 leading-relaxed pt-1">
              {yearlyForecast.forecast.ringkasan}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 print-break-avoid">
            <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-1">
              <h4 className="text-xs font-bold uppercase tracking-wide text-navy-900">
                Kepimpinan &amp; Pentadbiran
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {yearlyForecast.forecast.kepimpinan}
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-1">
              <h4 className="text-xs font-bold uppercase tracking-wide text-navy-900">
                Ekonomi &amp; Sara Hidup
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {yearlyForecast.forecast.ekonomi}
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-1">
              <h4 className="text-xs font-bold uppercase tracking-wide text-navy-900">
                Cuaca &amp; Tanaman
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {yearlyForecast.forecast.cuaca_tanaman}
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-1">
              <h4 className="text-xs font-bold uppercase tracking-wide text-navy-900">
                Kesejahteraan Awam
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {yearlyForecast.forecast.kesejahteraan}
              </p>
            </div>
          </div>

          {yearlyForecast.dayIndex === 6 && yearlyForecast.zuhalNotes.length > 0 && (
            <div className="rounded-2xl bg-amber-50/70 border border-amber-200 p-4 space-y-2.5 print-break-avoid">
              <h4 className="text-xs font-bold uppercase tracking-wide text-amber-950">
                Catatan Kedudukan Zuhal Mengikut Unsur (Hari Sabtu, ms. 140)
              </h4>
              <div className="grid gap-2 sm:grid-cols-2">
                {yearlyForecast.zuhalNotes.map((note) => (
                  <div
                    key={note.unsur}
                    className="rounded-xl bg-white border border-amber-200/80 p-3"
                  >
                    <p className="text-xs font-bold text-navy-900">Unsur {note.unsur}</p>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {note.huraian}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <p className="text-[11px] text-slate-500 px-1">
            {yearlyForecast.forecast.nota_rujukan}
          </p>
        </div>
      )}

      {/* SUB-TAB 4: DOA, HARI & PANTANG LARANG */}
      {activeTab === 'doa' && (
        <div className="space-y-4">
          {/* Penafian Wajib */}
          <div className="space-y-2">
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 flex items-start gap-2.5 text-xs text-amber-950">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <p className="leading-relaxed">{PENAFIAN_KITAB.hadisDanAqidah}</p>
            </div>
            <div className="rounded-2xl bg-rose-50 border border-rose-200 p-3.5 flex items-start gap-2.5 text-xs text-rose-950">
              <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <p className="leading-relaxed">{PENAFIAN_KITAB.perubatanModen}</p>
            </div>
          </div>

          {/* Penapis Kategori */}
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {DOA_FILTERS.map((kat) => {
              const isActive = doaKategori === kat;
              return (
                <button
                  key={kat}
                  type="button"
                  onClick={() => setDoaKategori(kat)}
                  className={`shrink-0 min-h-[38px] px-3.5 rounded-full text-xs font-bold border whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-navy-900 text-amber-300 border-navy-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {kat}
                </button>
              );
            })}
          </div>

          {/* 12 Bulan Hijrah: Hari Bercahaya, Berkelam, Saasah & Batil */}
          {showHijriMonths && (
            <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
              <div>
                <h3 className="text-sm font-bold text-navy-900">
                  Hari Bercahaya, Berkelam, Saasah &amp; Batil (12 Bulan Hijrah)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Rujukan asal Kitab Pati Rahsia ms. 127–128. Warna:
                  <span className="ml-1.5 text-emerald-700 font-semibold">Bercahaya</span> ·
                  <span className="ml-1 text-slate-600 font-semibold">Kelam</span> ·
                  <span className="ml-1 text-amber-700 font-semibold">Saasah</span> ·
                  <span className="ml-1 text-rose-700 font-semibold">Batil</span>
                </p>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {HIJRI_MONTH_DAYS.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="text-xs font-bold text-navy-900">{item.bulan}</h4>
                      <span className="text-[10px] text-slate-500 tabular-nums">
                        {item.jumlahCetak}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {item.segmen.map((seg, idx) => {
                        const styleMap = {
                          bercahaya: 'bg-emerald-50 text-emerald-800 border-emerald-200',
                          kelam: 'bg-slate-200/80 text-slate-700 border-slate-300',
                          saasah: 'bg-amber-50 text-amber-800 border-amber-200',
                          batil: 'bg-rose-50 text-rose-800 border-rose-200',
                        };
                        const labelMap = {
                          bercahaya: 'Bercahaya',
                          kelam: 'Kelam',
                          saasah: 'Saasah',
                          batil: 'Batil',
                        };
                        return (
                          <span
                            key={`${item.id}-${idx}`}
                            className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border tabular-nums ${styleMap[seg.status]}`}
                          >
                            {seg.mula === seg.tamat ? seg.mula : `${seg.mula}–${seg.tamat}`}{' '}
                            {labelMap[seg.status]}
                          </span>
                        );
                      })}
                    </div>
                    {item.notaSemakan && (
                      <p className="text-[10px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2 py-1 leading-relaxed">
                        {item.notaSemakan}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Koleksi Doa Disemak */}
          {filteredPrayers.length > 0 && (
            <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
              <h3 className="text-sm font-bold text-navy-900">
                Koleksi Doa &amp; Wirid (Disemak Terus daripada PDF)
              </h3>
              <div className="space-y-3">
                {filteredPrayers.map((p) => (
                  <article
                    key={p.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-2 print-break-avoid"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-bold text-navy-900">{p.tajuk}</h4>
                        <p className="text-[11px] text-slate-500">
                          {p.rujukanHalaman} · {p.bilangan}
                        </p>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">
                        {p.kategori}
                      </span>
                    </div>
                    <p
                      dir="rtl"
                      lang="ar"
                      className="font-arabic text-xl leading-loose text-navy-900 bg-white border border-slate-200 rounded-lg px-3 py-2.5 text-right"
                    >
                      {p.teksArab}
                    </p>
                    <p className="text-xs italic text-slate-700 leading-relaxed">
                      “{p.terjemahan}”
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">{p.panduan}</p>
                    {p.notaSemakan && (
                      <p className="text-[10px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 leading-relaxed">
                        {p.notaSemakan}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Petua & Pantang Larang Tradisional */}
          {filteredRemedies.length > 0 && (
            <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
              <h3 className="text-sm font-bold text-navy-900">
                Rujukan Petua &amp; Pantang Larang Tradisional
              </h3>
              <div className="space-y-3">
                {filteredRemedies.map((r) => (
                  <article
                    key={r.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-2 print-break-avoid"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-bold text-navy-900">{r.tajuk}</h4>
                        <p className="text-[11px] text-slate-500">{r.rujukanHalaman}</p>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">
                        {r.kategori}
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">{r.ringkasan}</p>
                    {r.pantang.length > 0 && (
                      <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600">
                        {r.pantang.map((pt, idx) => (
                          <li key={`${r.id}-${idx}`}>{pt}</li>
                        ))}
                      </ul>
                    )}
                    {r.notaSemakan && (
                      <p className="text-[10px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 leading-relaxed">
                        {r.notaSemakan}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </div>
          )}

          {!showHijriMonths && filteredPrayers.length === 0 && filteredRemedies.length === 0 && (
            <div className="rounded-2xl bg-white border border-slate-200 p-6 text-center text-xs text-slate-500">
              Tiada rekod bagi kategori penapis ini. Pilih kategori lain atau klik &ldquo;Semua&rdquo;.
            </div>
          )}
        </div>
      )}

      <WafakModal wafak={activeWafak} onClose={() => setActiveWafak(null)} />
    </div>
  );
}
