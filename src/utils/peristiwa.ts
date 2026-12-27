import {
  ELEMEN_BY_NUMBER,
  WARNA_AURA_BY_ELEMEN,
  WARNA_HARIAN,
  WARNA_HEX,
  type ElemenKey,
  type WarnaHarianEntry,
} from '../data/metafizikData';
import {
  HIJRI_MONTH_DAYS,
  PENAFIAN_KITAB,
  VERIFIED_PRAYERS,
  getWorldlyYearForecast,
  patiRahsiaData,
  type HijriMonthDaysEntry,
  type NamaHari,
  type VerifiedPrayerEntry,
} from './patiRahsia';
import { calculatePyramid, parseBirthDate, reduceToSingleDigit } from './metafizik';
import { evaluateHariBaik, getWeton, type HariMelayu, type WetonResult } from './primbon';
import {
  ZODIAK_DATA,
  getChineseZodiac,
  getYearlyForecast,
  type ChineseZodiacResult,
  type ZodiacColor,
  type ZodiacEntry,
} from './zodiak';

export type EventType = 'umum' | 'majlis' | 'pindah' | 'berniaga' | 'musafir';

export interface EventTypeOption {
  id: EventType;
  label: string;
  shortLabel: string;
  deskripsi: string;
}

export const EVENT_TYPE_OPTIONS: EventTypeOption[] = [
  {
    id: 'umum',
    label: 'Umum / Hari Ini',
    shortLabel: 'Umum',
    deskripsi: 'Semakan tenaga harian, tarikh Hijri Malaysia, waktu terbaik dan panduan am.',
  },
  {
    id: 'majlis',
    label: 'Majlis Perkahwinan / Pertunangan',
    shortLabel: 'Majlis & Akad',
    deskripsi: 'Fokus kesesuaian akad nikah, walimatulurus, pertunangan dan keraian keluarga.',
  },
  {
    id: 'pindah',
    label: 'Pindah Rumah',
    shortLabel: 'Pindah Rumah',
    deskripsi: 'Fokus keserasian masuk rumah baharu, doa keberkatan kediaman dan susun arah.',
  },
  {
    id: 'berniaga',
    label: 'Mula Berniaga / Tandatangan Kontrak',
    shortLabel: 'Berniaga & Kontrak',
    deskripsi: 'Fokus pelancaran perniagaan, rundingan, perjanjian rasmi dan aliran rezeki.',
  },
  {
    id: 'musafir',
    label: 'Musafir / Perjalanan Jauh',
    shortLabel: 'Musafir',
    deskripsi: 'Fokus keselamatan perjalanan, arah Rijalul Ghaib, waktu bertolak dan doa musafir.',
  },
];

export const BULAN_MASIHI_MELAYU = [
  'Januari',
  'Februari',
  'Mac',
  'April',
  'Mei',
  'Jun',
  'Julai',
  'Ogos',
  'September',
  'Oktober',
  'November',
  'Disember',
];

export const BULAN_HIJRI_MELAYU = [
  'Muharam',
  'Safar',
  'Rabiulawal',
  'Rabiulakhir',
  'Jamadilawal',
  'Jamadilakhir',
  'Rejab',
  'Syaaban',
  'Ramadan',
  'Syawal',
  'Zulkaedah',
  'Zulhijah',
];

export type HijriOffset = -1 | 0 | 1;

export interface MalaysiaHijriDate {
  day: number;
  monthIndex: number; // 0..11
  monthName: string;
  year: number;
  formatted: string;
  isCalibrated: boolean;
  offsetDays: HijriOffset;
  sourceNote: string;
}

/**
 * Jadual rujukan permulaan 1 haribulan Hijriah mengikut Takwim Hijri Malaysia
 * (JAKIM / Imkanur Rukyah MABIMS) bagi tahun 1446H–1450H (Julai 2024 – Mei 2028).
 * Disahkan: 1 Rejab 1448H = 2026-12-11 -> 2026-12-26 = 16 Rejab 1448H.
 */
interface HijriMonthAnchor {
  year: number;
  monthIndex: number; // 0..11
  startIso: string; // YYYY-MM-DD (UTC midnight)
}

const MALAYSIA_HIJRI_ANCHORS: HijriMonthAnchor[] = [
  // 1446H
  { year: 1446, monthIndex: 0, startIso: '2024-07-07' },
  { year: 1446, monthIndex: 1, startIso: '2024-08-06' },
  { year: 1446, monthIndex: 2, startIso: '2024-09-05' },
  { year: 1446, monthIndex: 3, startIso: '2024-10-04' },
  { year: 1446, monthIndex: 4, startIso: '2024-11-03' },
  { year: 1446, monthIndex: 5, startIso: '2024-12-03' },
  { year: 1446, monthIndex: 6, startIso: '2025-01-01' },
  { year: 1446, monthIndex: 7, startIso: '2025-01-31' },
  { year: 1446, monthIndex: 8, startIso: '2025-03-02' },
  { year: 1446, monthIndex: 9, startIso: '2025-03-31' },
  { year: 1446, monthIndex: 10, startIso: '2025-04-29' },
  { year: 1446, monthIndex: 11, startIso: '2025-05-29' },
  // 1447H
  { year: 1447, monthIndex: 0, startIso: '2025-06-27' },
  { year: 1447, monthIndex: 1, startIso: '2025-07-26' },
  { year: 1447, monthIndex: 2, startIso: '2025-08-25' },
  { year: 1447, monthIndex: 3, startIso: '2025-09-23' },
  { year: 1447, monthIndex: 4, startIso: '2025-10-23' },
  { year: 1447, monthIndex: 5, startIso: '2025-11-22' },
  { year: 1447, monthIndex: 6, startIso: '2025-12-21' },
  { year: 1447, monthIndex: 7, startIso: '2026-01-20' },
  { year: 1447, monthIndex: 8, startIso: '2026-02-19' },
  { year: 1447, monthIndex: 9, startIso: '2026-03-21' },
  { year: 1447, monthIndex: 10, startIso: '2026-04-19' },
  { year: 1447, monthIndex: 11, startIso: '2026-05-18' },
  // 1448H
  { year: 1448, monthIndex: 0, startIso: '2026-06-17' },
  { year: 1448, monthIndex: 1, startIso: '2026-07-16' },
  { year: 1448, monthIndex: 2, startIso: '2026-08-14' },
  { year: 1448, monthIndex: 3, startIso: '2026-09-13' },
  { year: 1448, monthIndex: 4, startIso: '2026-10-12' },
  { year: 1448, monthIndex: 5, startIso: '2026-11-11' },
  { year: 1448, monthIndex: 6, startIso: '2026-12-11' },
  { year: 1448, monthIndex: 7, startIso: '2027-01-10' },
  { year: 1448, monthIndex: 8, startIso: '2027-02-08' },
  { year: 1448, monthIndex: 9, startIso: '2027-03-10' },
  { year: 1448, monthIndex: 10, startIso: '2027-04-08' },
  { year: 1448, monthIndex: 11, startIso: '2027-05-08' },
  // 1449H
  { year: 1449, monthIndex: 0, startIso: '2027-06-06' },
  { year: 1449, monthIndex: 1, startIso: '2027-07-06' },
  { year: 1449, monthIndex: 2, startIso: '2027-08-04' },
  { year: 1449, monthIndex: 3, startIso: '2027-09-03' },
  { year: 1449, monthIndex: 4, startIso: '2027-10-02' },
  { year: 1449, monthIndex: 5, startIso: '2027-11-01' },
  { year: 1449, monthIndex: 6, startIso: '2027-11-30' },
  { year: 1449, monthIndex: 7, startIso: '2027-12-30' },
  { year: 1449, monthIndex: 8, startIso: '2028-01-28' },
  { year: 1449, monthIndex: 9, startIso: '2028-02-27' },
  { year: 1449, monthIndex: 10, startIso: '2028-03-27' },
  { year: 1449, monthIndex: 11, startIso: '2028-04-26' },
  // Sempadan penutup 1450H
  { year: 1450, monthIndex: 0, startIso: '2028-05-25' },
];

function isoToUtcDays(iso: string): number {
  const [y, m, d] = iso.split('-').map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}

const ANCHORS_WITH_DAYS = MALAYSIA_HIJRI_ANCHORS.map((a) => ({
  ...a,
  utcDays: isoToUtcDays(a.startIso),
}));

// Algoritma Hijri Tabular (Kuwaiti / Civil) sebagai sandaran luar talian di luar julat kalibrasi
function civilGregorianToHijri(utcDays: number): { day: number; monthIndex: number; year: number } {
  // Julian Day Number pada tengah hari UTC
  const jd = utcDays + 2440588;
  let l = jd - 1948440 + 10632;
  const n = Math.floor((l - 1) / 10631);
  l = l - 10631 * n + 354;
  const j =
    Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719) +
    Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
  l =
    l -
    Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
    Math.floor(j / 16) * Math.floor((15238 * j) / 43) +
    29;
  const month = Math.floor((24 * l) / 709); // 1..12
  const day = l - Math.floor((709 * month) / 24);
  const year = 30 * n + j - 30;
  return {
    day: Math.max(1, Math.min(30, day)),
    monthIndex: Math.max(0, Math.min(11, month - 1)),
    year,
  };
}

/**
 * Menukar tarikh Masihi (`Date` atau rentetan `YYYY-MM-DD`) kepada tarikh Hijri Malaysia
 * (piawaian Imkanur Rukyah / JAKIM) secara luar talian bersama sokongan Pelarasan Falak (±1 hari).
 */
export function toMalaysiaHijri(
  dateInput: Date | string,
  offsetDays: HijriOffset = 0,
): MalaysiaHijriDate {
  let iso: string;
  if (typeof dateInput === 'string') {
    const parsed = parseBirthDate(dateInput);
    iso = parsed ? parsed.iso : '2026-12-26';
  } else {
    const y = dateInput.getFullYear();
    const m = String(dateInput.getMonth() + 1).padStart(2, '0');
    const d = String(dateInput.getDate()).padStart(2, '0');
    iso = `${y}-${m}-${d}`;
  }

  // Pelarasan Falak (+1 hari menganjak tarikh Hijri ke hadapan 1 hari; -1 ke belakang 1 hari)
  const targetDays = isoToUtcDays(iso) + offsetDays;

  const firstAnchor = ANCHORS_WITH_DAYS[0];
  const lastAnchor = ANCHORS_WITH_DAYS[ANCHORS_WITH_DAYS.length - 1];

  if (targetDays >= firstAnchor.utcDays && targetDays < lastAnchor.utcDays) {
    let matched = firstAnchor;
    for (let i = 0; i < ANCHORS_WITH_DAYS.length - 1; i++) {
      if (
        targetDays >= ANCHORS_WITH_DAYS[i].utcDays &&
        targetDays < ANCHORS_WITH_DAYS[i + 1].utcDays
      ) {
        matched = ANCHORS_WITH_DAYS[i];
        break;
      }
    }
    const day = targetDays - matched.utcDays + 1;
    const monthName = BULAN_HIJRI_MELAYU[matched.monthIndex] ?? 'Muharam';
    return {
      day,
      monthIndex: matched.monthIndex,
      monthName,
      year: matched.year,
      formatted: `${day} ${monthName} ${matched.year}H`,
      isCalibrated: true,
      offsetDays,
      sourceNote: 'Takwim Hijri Malaysia (Imkanur Rukyah JAKIM · Luar Talian)',
    };
  }

  const fallback = civilGregorianToHijri(targetDays);
  const monthName = BULAN_HIJRI_MELAYU[fallback.monthIndex] ?? 'Muharam';
  return {
    day: fallback.day,
    monthIndex: fallback.monthIndex,
    monthName,
    year: fallback.year,
    formatted: `${fallback.day} ${monthName} ${fallback.year}H`,
    isCalibrated: false,
    offsetDays,
    sourceNote: 'Anggaran Hisab Falak Luar Talian (gunakan Pelarasan ±1 jika perlu)',
  };
}

// --- Status Hari Hijriah (Kitab Pati Rahsia ms. 127–128) ---
export type HijriStatusCode = 'bercahaya' | 'kelam' | 'saasah' | 'batil';

export interface HijriDayStatusResult {
  status: HijriStatusCode;
  label: string;
  ringkas: string;
  huraian: string;
  bulanEntry: HijriMonthDaysEntry;
}

const HIJRI_STATUS_META: Record<
  HijriStatusCode,
  { label: string; ringkas: string; huraian: string }
> = {
  bercahaya: {
    label: 'Hari Bercahaya (Baik)',
    ringkas: 'Terang, diberkati dan amat digalakkan untuk majlis, akad, berniaga atau memulakan hajat.',
    huraian:
      'Dalam jadual 12 bulan Kitab Pati Rahsia (ms. 127–128), hari Bercahaya menandakan tenaga yang lapang dan mudah membawa keberkatan pada urusan baik, majlis keramaian, pindah rumah serta perjalanan.',
  },
  kelam: {
    label: 'Hari Berkelam (Berhati-hati)',
    ringkas: 'Kurang terang menurut tradisi — utamakan persiapan rapi, doa perlindungan dan elak terburu-buru.',
    huraian:
      'Hari Berkelam mengingatkan agar lebih berwaspada, menyemak semula butiran perjanjian atau laluan perjalanan, serta memperbanyakkan selawat dan doa keselamatan jika urusan perlu diteruskan.',
  },
  saasah: {
    label: 'Hari Saasah (Ujian / Sederhana)',
    ringkas: 'Memerlukan kesabaran dan ketenangan; sesuai untuk urusan rutin berbanding risiko besar.',
    huraian:
      'Istilah Saasah dalam kitab merujuk kepada hari yang memerlukan ketelitian tinggi dan kawalan emosi. Sesuai untuk merancang, mengemas atau menyelesaikan kerja tertangguh secara tenang.',
  },
  batil: {
    label: 'Hari Batil (Kurang Sesuai)',
    ringkas: 'Tradisi menyarankan tangguh pelancaran besar jika ada pilihan, atau pilih jam Ketika yang baik.',
    huraian:
      'Dalam rujukan tradisi Kitab Pati Rahsia, hari Batil kurang digalakkan untuk memulakan akad besar atau pelaburan baharu. Jika tarikh sudah ditetapkan, pilih jam Ketika Bintang Tujuh yang baik dan mulakan dengan doa.',
  },
};

export function getHijriDayStatus(monthIndex: number, hijriDay: number): HijriDayStatusResult {
  const safeIdx = Math.max(0, Math.min(11, monthIndex));
  const entry = HIJRI_MONTH_DAYS[safeIdx] ?? HIJRI_MONTH_DAYS[0];
  const clampedDay = Math.max(1, Math.min(30, hijriDay));
  const seg = entry.segmen.find((s) => clampedDay >= s.mula && clampedDay <= s.tamat);
  const status: HijriStatusCode = seg?.status ?? 'bercahaya';
  const meta = HIJRI_STATUS_META[status];
  return {
    status,
    ...meta,
    bulanEntry: entry,
  };
}

// --- Rijalul Ghaib (Kitab Pati Rahsia ms. 123–124) ---
export interface RijalulGhaibResult {
  hijriDay: number;
  arah: string;
  arahArab: string;
  sudutDarjah: number; // 0 = Utara, 90 = Timur, 180 = Selatan, 270 = Barat
  panduanMusafir: string;
  adab: string;
  rujukan: string;
}

export function getRijalulGhaibPosition(hijriDay: number): RijalulGhaibResult {
  const d = Math.max(1, Math.min(30, hijriDay));
  // Pemetaan terus daripada teks Kitab Pati Rahsia (ms. 124) serta kitaran 8 arah klasik
  let arah = 'Timur (Masyrik)';
  let arahArab = 'المشرق';
  let sudutDarjah = 90;

  if ([7, 14, 22, 29].includes(d)) {
    arah = 'Timur (Masyrik)';
    arahArab = 'المشرق';
    sudutDarjah = 90;
  } else if ([1, 6, 16, 21, 28].includes(d)) {
    arah = 'Timur Laut (Antara Timur & Utara)';
    arahArab = 'بين المشرق والشمال';
    sudutDarjah = 45;
  } else if ([3, 15, 23, 30].includes(d)) {
    arah = 'Utara (Sisiran Utara)';
    arahArab = 'الشمال';
    sudutDarjah = 0;
  } else if ([5, 13, 19, 27].includes(d)) {
    arah = 'Barat (Maghrib)';
    arahArab = 'المغرب';
    sudutDarjah = 270;
  } else if ([2, 10, 17, 25].includes(d)) {
    arah = 'Barat Laut (Antara Barat & Kiblat)';
    arahArab = 'بين المغرب والقبلة';
    sudutDarjah = 315;
  } else if ([8, 9, 18, 24, 26].includes(d)) {
    arah = 'Tenggara / Antara Timur & Kiblat';
    arahArab = 'بين المشرق والقبلة';
    sudutDarjah = 135;
  } else if ([4, 11, 20].includes(d)) {
    arah = 'Barat Daya (Antara Barat & Selatan)';
    arahArab = 'بين المغرب والجنوب';
    sudutDarjah = 225;
  } else {
    // hari 12
    arah = 'Selatan (Janub)';
    arahArab = 'الجنوب';
    sudutDarjah = 180;
  }

  return {
    hijriDay: d,
    arah,
    arahArab,
    sudutDarjah,
    panduanMusafir: `Pada ${d} haribulan Hijriah, kedudukan Rijalul Ghaib dicatatkan di arah ${arah}. Dalam adab musafir klasik, digalakkan memulakan langkah dengan doa serta tidak menghadap secara berlawanan secara kasar—utamakan arah yang selari atau menyebelahi ke kanan/belakang.`,
    adab: 'Berserah diri sepenuhnya kepada Allah SWT, mulakan perjalanan dengan Bismillah, Ayat Kursi serta doa musafir.',
    rujukan: 'Rujukan: Kitab Pati Rahsia, ms. 123–124',
  };
}

// --- Ketika Bintang Tujuh Lengkap (12 Jam Siang & 12 Jam Malam, ms. 128–136) ---
export type KetikaRating = 'baik' | 'sederhana' | 'nahas';

export interface KetikaSlot {
  jamKe: number;
  masa: string;
  planet: string;
  arab: string;
  sifat: string;
  rating: KetikaRating;
  labelStatus: string;
  sesuaiUntuk: string[];
  huraian: string;
}

const JAM_SIANG_LABELS = [
  '6:00 PG – 7:00 PG',
  '7:00 PG – 8:00 PG',
  '8:00 PG – 9:00 PG',
  '9:00 PG – 10:00 PG',
  '10:00 PG – 11:00 PG',
  '11:00 PG – 12:00 TGH',
  '12:00 TGH – 1:00 PTG',
  '1:00 PTG – 2:00 PTG',
  '2:00 PTG – 3:00 PTG',
  '3:00 PTG – 4:00 PTG',
  '4:00 PTG – 5:00 PTG',
  '5:00 PTG – 6:00 PTG',
];

const JAM_MALAM_LABELS = [
  '6:00 PTG – 7:00 MLM',
  '7:00 MLM – 8:00 MLM',
  '8:00 MLM – 9:00 MLM',
  '9:00 MLM – 10:00 MLM',
  '10:00 MLM – 11:00 MLM',
  '11:00 MLM – 12:00 TGH MLM',
  '12:00 TGH MLM – 1:00 PG',
  '1:00 PG – 2:00 PG',
  '2:00 PG – 3:00 PG',
  '3:00 PG – 4:00 PG',
  '4:00 PG – 5:00 PG',
  '5:00 PG – 6:00 PG',
];

const PLANET_KETIKA_META: Record<
  string,
  { rating: KetikaRating; labelStatus: string; sesuaiUntuk: string[]; huraian: string }
> = {
  Matahari: {
    rating: 'baik',
    labelStatus: 'Baik · Wibawa',
    sesuaiUntuk: ['Musafir', 'Urusan Rasmi', 'Majlis / Akad'],
    huraian:
      'Sesuai memulakan perjalanan, menghadap pembesar atau pihak berkuasa, memakai pakaian baharu dan mengurus majlis rasmi.',
  },
  Zuhrah: {
    rating: 'baik',
    labelStatus: 'Baik · Harmoni',
    sesuaiUntuk: ['Akad Nikah', 'Majlis', 'Silaturahim'],
    huraian:
      'Sangat baik untuk akad nikah, pertunangan, mendamaikan hubungan, perbincangan kekeluargaan dan urusan berkasih sayang.',
  },
  Utarid: {
    rating: 'baik',
    labelStatus: 'Baik · Niaga & Ilmu',
    sesuaiUntuk: ['Berniaga', 'Kontrak', 'Musafir'],
    huraian:
      'Baik untuk jual beli, menandatangani surat atau kontrak, menulis, menuntut ilmu, pindah rumah serta memulakan perjalanan.',
  },
  Bulan: {
    rating: 'sederhana',
    labelStatus: 'Sederhana · Tenang',
    sesuaiUntuk: ['Urusan Ringan', 'Keluarga'],
    huraian:
      'Sesuai untuk urusan harian ringan, menziarahi keluarga atau kerja asas rumah; kurang digalakkan untuk urusan jual beli berisiko besar.',
  },
  Zuhal: {
    rating: 'nahas',
    labelStatus: 'Nahas · Elakkan',
    sesuaiUntuk: ['Elak Pelancaran Besar'],
    huraian:
      'Waktu Zuhal ditanda nahas dalam kitab — elakkan memulakan majlis besar, akad atau pelaburan baharu; fokus pada rehat dan muhasabah.',
  },
  Musytari: {
    rating: 'baik',
    labelStatus: 'Sangat Baik · Berkat',
    sesuaiUntuk: ['Semua Hajat Baik', 'Berniaga', 'Akad', 'Pindah Rumah'],
    huraian:
      'Waktu paling berkat untuk berniaga, akad nikah, membina/pindah rumah, memulakan projek, bermusafir dan berdoa memohon kelapangan rezeki.',
  },
  Marikh: {
    rating: 'nahas',
    labelStatus: 'Berjaga-jaga · Tegas',
    sesuaiUntuk: ['Elak Pertikaian'],
    huraian:
      'Tenaga keras dan mudah mencetuskan pertelingkahan atau tergesa-gesa; elakkan perjalanan berisiko atau rundingan sensitif tanpa persediaan.',
  },
};

export function getKetikaBintangTujuhLengkap(hari: NamaHari): {
  siang: KetikaSlot[];
  malam: KetikaSlot[];
  waktuTerbaikSiang: KetikaSlot[];
  waktuElakSiang: KetikaSlot[];
} {
  const map = patiRahsiaData.permulaan_hari_bintang as Record<string, number | string>;
  const startSiang = Number(map[hari] ?? 0);
  const startMalam = (startSiang + 12) % 7;
  const bintang = patiRahsiaData.turutan_bintang_tujuh;

  const buildSlots = (labels: string[], startIndex: number): KetikaSlot[] =>
    labels.map((masa, idx) => {
      const planet = bintang[(startIndex + idx) % bintang.length];
      const meta = PLANET_KETIKA_META[planet.nama] ?? PLANET_KETIKA_META.Bulan;
      return {
        jamKe: idx + 1,
        masa,
        planet: planet.nama,
        arab: planet.arab,
        sifat: planet.sifat,
        rating: meta.rating,
        labelStatus: meta.labelStatus,
        sesuaiUntuk: meta.sesuaiUntuk,
        huraian: meta.huraian,
      };
    });

  const siang = buildSlots(JAM_SIANG_LABELS, startSiang);
  const malam = buildSlots(JAM_MALAM_LABELS, startMalam);

  return {
    siang,
    malam,
    waktuTerbaikSiang: siang.filter((s) => s.rating === 'baik'),
    waktuElakSiang: siang.filter((s) => s.rating === 'nahas'),
  };
}

// --- Doa & Pantang Larang Mengikut Jenis Peristiwa ---
export interface EventPrayerItem {
  id: string;
  tajuk: string;
  rujukan: string;
  teksArab: string;
  terjemahan: string;
  panduan: string;
}

const EXTRA_EVENT_PRAYERS: Record<EventType, EventPrayerItem[]> = {
  musafir: [
    {
      id: 'doa-musafir-kenderaan',
      tajuk: 'Doa Menaiki Kenderaan & Bermusafir',
      rujukan: 'Surah Az-Zukhruf: 13–14 · Sunnah Musafir',
      teksArab:
        'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ ۝ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ',
      terjemahan:
        'Maha Suci Tuhan yang telah menundukkan kenderaan ini untuk kami, padahal kami sebelumnya tidak mampu menguasainya. Dan sesungguhnya kepada Tuhan kamilah kami akan kembali.',
      panduan: 'Dibaca sebaik memulakan perjalanan sambil bertawakal kepada Allah SWT.',
    },
  ],
  majlis: [
    {
      id: 'doa-keberkatan-pengantin',
      tajuk: 'Doa Keberkatan Majlis & Pasangan',
      rujukan: 'Riwayat Abu Dawud & At-Tirmizi',
      teksArab:
        'بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
      terjemahan:
        'Semoga Allah memberkatimu, melimpahkan keberkatan ke atasmu, serta menghimpunkan kamu berdua dalam kebaikan.',
      panduan: 'Dibaca sebagai ucapan doa untuk pasangan pengantin dan keberkatan majlis.',
    },
  ],
  pindah: [
    {
      id: 'doa-masuk-rumah-baharu',
      tajuk: 'Doa Masuk Kediaman Baharu (Surah Al-Mu’minun: 29)',
      rujukan: 'Al-Quran, Al-Mu’minun: 29',
      teksArab:
        'رَبِّ أَنزِلْنِي مُنزَلًا مُّبَارَكًا وَأَنتَ خَيْرُ الْمُنزِلِينَ',
      terjemahan:
        'Wahai Tuhanku, tempatkanlah aku pada tempat yang diberkati, dan Engkaulah sebaik-baik pemberi tempat.',
      panduan: 'Amalkan bersama bacaan Surah Al-Baqarah atau Ayat Kursi semasa mula mendiami rumah baharu.',
    },
  ],
  berniaga: [
    {
      id: 'doa-permudah-urusan',
      tajuk: 'Doa Kelapangan Dada & Kemudahan Urusan',
      rujukan: 'Al-Quran, Surah Taha: 25–28',
      teksArab:
        'رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ۝ وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي ۝ يَفْقَهُوا قَوْلِي',
      terjemahan:
        'Wahai Tuhanku, lapangkanlah bagiku dadaku, mudahkanlah bagiku urusanku, dan lepaskanlah kekakuan daripada lidahku supaya mereka faham perkataanku.',
      panduan: 'Sangat baik dibaca sebelum memulakan perniagaan, pembentangan atau menandatangani kontrak.',
    },
  ],
  umum: [],
};

const EVENT_TABOOS: Record<EventType, string[]> = {
  umum: [
    'Elakkan memulakan urusan penting dalam keadaan marah, tergesa-gesa atau tanpa semakan.',
    'Tunggu 12 minit ketika peralihan satu jam Ketika Bintang Tujuh ke jam berikutnya (Kitab Pati Rahsia, ms. 129).',
    'Pelihara tutur kata daripada keluhan atau dusta agar keberkatan hari terpelihara.',
  ],
  majlis: [
    'Elakkan pembaziran melampau dan pertelingkahan kecil sesama keluarga pada hari majlis.',
    'Selesaikan semakan dokumen, masa akad dan susunan tetamu lebih awal daripada jam Zuhal/Marikh.',
    'Utamakan bacaan doa selamat dan adab menyantuni tetamu daripada awal hingga tamat majlis.',
  ],
  pindah: [
    'Elakkan masuk rumah baharu dalam keadaan rumah gelap atau tidak dibersihkan terlebih dahulu.',
    'Mulakan kemasukan dengan langkah kanan, salam, doa dan sedikit jamuan kesyukuran keluarga.',
    'Elakkan perbalahan atau kata-kata kasar pada hari pertama mendiami kediaman baharu.',
  ],
  berniaga: [
    'Jangan menandatangani kontrak secara tergesa-gesa pada jam Zuhal/Marikh tanpa meneliti terma.',
    'Jauhi unsur riba, penipuan timbangan atau janji manis yang tidak mampu ditepati.',
    'Mulakan perniagaan dengan bersedekah di awal pagi serta akad jual beli yang telus.',
  ],
  musafir: [
    'Elakkan bertolak dalam keadaan letih melampau atau tanpa menyemak keselamatan kenderaan.',
    'Perhatikan arah Rijalul Ghaib sebagai panduan adab klasik sambil mengutamakan keselamatan jalan raya.',
    'Elakkan bertengkar sebelum berangkat; minta restu keluarga dan mulakan dengan doa musafir.',
  ],
};

function toPrayerItem(p: VerifiedPrayerEntry): EventPrayerItem {
  return {
    id: p.id,
    tajuk: p.tajuk,
    rujukan: `Kitab Pati Rahsia (${p.rujukanHalaman})`,
    teksArab: p.teksArab,
    terjemahan: p.terjemahan,
    panduan: p.panduan,
  };
}

export function getEventPrayersAndTaboos(eventType: EventType): {
  prayers: EventPrayerItem[];
  pantangLarang: string[];
} {
  const byId = (id: string) => VERIFIED_PRAYERS.find((p) => p.id === id);
  const selected: EventPrayerItem[] = [...EXTRA_EVENT_PRAYERS[eventType]];

  if (eventType === 'majlis') {
    const p1 = byId('doa-istikharah');
    const p2 = byId('doa-pelindung-pagi-petang');
    if (p1) selected.push(toPrayerItem(p1));
    if (p2) selected.push(toPrayerItem(p2));
  } else if (eventType === 'berniaga') {
    const p1 = byId('doa-hutang');
    const p2 = byId('doa-istikharah');
    if (p1) selected.push(toPrayerItem(p1));
    if (p2) selected.push(toPrayerItem(p2));
  } else if (eventType === 'musafir') {
    const p1 = byId('doa-pelindung-pagi-petang');
    const p2 = byId('doa-pagi-petang-5');
    if (p1) selected.push(toPrayerItem(p1));
    if (p2) selected.push(toPrayerItem(p2));
  } else if (eventType === 'pindah') {
    const p1 = byId('doa-pelindung-pagi-petang');
    const p2 = byId('doa-at-taubah-128-129');
    if (p1) selected.push(toPrayerItem(p1));
    if (p2) selected.push(toPrayerItem(p2));
  } else {
    const p1 = byId('doa-pelindung-pagi-petang');
    const p2 = byId('doa-hutang');
    if (p1) selected.push(toPrayerItem(p1));
    if (p2) selected.push(toPrayerItem(p2));
  }

  return {
    prayers: selected,
    pantangLarang: EVENT_TABOOS[eventType],
  };
}

// --- Penilaian Primbon Nusantara (Hari Baik, Musafir & Pantang Larang Hari) ---
export interface PrimbonEventResult {
  weton: WetonResult;
  majlisAkad: { sesuai: boolean; catatan: string };
  pindahRumah: { sesuai: boolean; catatan: string };
  berniaga: { sesuai: boolean; catatan: string };
  musafir: { sesuai: boolean; catatan: string };
  pantangHari: string[];
  watakHari: string;
}

const PANTANG_HARI_PRIMBON: Record<HariMelayu, { watak: string; pantang: string[] }> = {
  Ahad: {
    watak: 'Hari Matahari — berwibawa, cerah dan baik untuk perancangan umum serta silaturahim.',
    pantang: [
      'Elakkan sikap terlalu terburu-buru atau memaksa kehendak dalam perbincangan keluarga.',
      'Jika bermusafir jauh ke arah Barat secara mendadak, semak perancangan dan berehat secukupnya.',
    ],
  },
  Isnin: {
    watak: 'Hari Bulan — lembut, tertib dan sesuai untuk permulaan kerja serta komunikasi harmoni.',
    pantang: [
      'Elakkan membuat keputusan besar ketika hati ragu-ragu; dapatkan pandangan orang berpengalaman.',
      'Jaga ketepatan masa agar urusan tidak tertangguh ke sebelah petang.',
    ],
  },
  Selasa: {
    watak: 'Hari Marikh — bertenaga tinggi, berani tetapi mudah panas emosi.',
    pantang: [
      'Dalam tradisi Primbon, hari Selasa cenderung berunsur panas — elakkan pertelingkahan lisan atau urusan sensitif tanpa persediaan.',
      'Kawal kelajuan ketika memandu dan elakkan membuat keputusan kewangan mengikut emosi.',
    ],
  },
  Rabu: {
    watak: 'Hari Utarid — cergas, bijak dan sangat sesuai untuk rundingan, ilmu serta perniagaan.',
    pantang: [
      'Elakkan menabur janji tanpa catatan bertulis; pastikan setiap perjanjian disemak teliti.',
      'Jangan leka dengan hal remeh sehingga terlepas waktu terbaik pada sebelah pagi.',
    ],
  },
  Khamis: {
    watak: 'Hari Musytari — hari berkat, tenang dan digemari untuk majlis, akad dan hajat besar.',
    pantang: [
      'Elakkan bersikap terlalu yakin tanpa pelan sandaran dalam majlis atau urusan kontrak.',
      'Pelihara niat baik dan perbanyakkan rasa syukur serta sedekah.',
    ],
  },
  Jumaat: {
    watak: 'Hari Zuhrah — penuh keberkatan, kemesraan dan sangat mulia untuk doa serta majlis keluarga.',
    pantang: [
      'Susun atur acara supaya menghormati waktu solat Jumaat dan ketenangan jemaah.',
      'Elakkan memulakan urusan penting secara tergesa-gesa sejurus sebelum waktu Zohor.',
    ],
  },
  Sabtu: {
    watak: 'Hari Zuhal — tegas, kukuh dan berdaya tahan, namun memerlukan kesabaran tinggi.',
    pantang: [
      'Elakkan sikap keras kepala atau menangguhkan semakan keselamatan sebelum berjalan jauh.',
      'Beri perhatian kepada kesihatan warga emas dan keselesaan tetamu sekiranya mengadakan majlis.',
    ],
  },
};

export function evaluatePrimbonEvent(isoDate: string): PrimbonEventResult | null {
  const base = evaluateHariBaik(isoDate);
  if (!base) return null;
  const { weton, pindahRumah, berniaga, majlisAkad } = base;
  const n = weton.neptuJumlah;

  // Tradisi Primbon: perjalanan/musafir paling digemari pada hari baki neptu seimbang (bukan Selasa Kliwon / neptu terlalu ekstrem)
  const musafirSesuai =
    [9, 10, 11, 12, 13, 14, 15, 16].includes(n) &&
    !(weton.hari === 'Selasa' && weton.pasaran === 'Kliwon');

  const musafir = musafirSesuai
    ? {
        sesuai: true,
        catatan: `Weton ${weton.hari} ${weton.pasaran} (Neptu ${n}) seimbang untuk perjalanan dan musafir — utamakan waktu pagi yang tenang.`,
      }
    : {
        sesuai: false,
        catatan: `Weton ${weton.hari} ${weton.pasaran} (Neptu ${n}) disarankan lebih berwaspada di jalan raya; mulakan dengan doa musafir dan elak memandu ketika letih.`,
      };

  const hariInfo = PANTANG_HARI_PRIMBON[weton.hari];
  const pantangHari = [...hariInfo.pantang];
  if (weton.pasaran === 'Kliwon') {
    pantangHari.push(
      'Pasaran Kliwon membawa unsur ketajaman batin — jaga adab, tutur kata dan banyakkan doa ketenangan.',
    );
  } else if (weton.pasaran === 'Pahing') {
    pantangHari.push(
      'Pasaran Pahing berunsur bersemangat tinggi — elakkan keputusan impulsif atau berbelanja melampau.',
    );
  } else if (weton.pasaran === 'Wage') {
    pantangHari.push(
      'Pasaran Wage bersifat tenang dan berhemat — bagus untuk urusan terancang tetapi elakkan sikap terlalu kaku.',
    );
  } else if (weton.pasaran === 'Legi') {
    pantangHari.push(
      'Pasaran Legi melambangkan kemanisan dan pergaulan — jaga sempadan agar tidak mudah terpengaruh janji kosong.',
    );
  } else {
    pantangHari.push(
      'Pasaran Pon membawa sifat tegas dan berwibawa — pastikan perbincangan dijalankan dengan lemah lembut.',
    );
  }

  return {
    weton,
    majlisAkad,
    pindahRumah,
    berniaga,
    musafir,
    pantangHari,
    watakHari: hariInfo.watak,
  };
}

// --- Fengshui & Zodiak Cina (Harian Sexagenary Pillar + Tahunan) ---
const HEAVENLY_STEMS = [
  { elemen: 'Kayu', polariti: 'Yang' as const },
  { elemen: 'Kayu', polariti: 'Yin' as const },
  { elemen: 'Api', polariti: 'Yang' as const },
  { elemen: 'Api', polariti: 'Yin' as const },
  { elemen: 'Tanah', polariti: 'Yang' as const },
  { elemen: 'Tanah', polariti: 'Yin' as const },
  { elemen: 'Logam', polariti: 'Yang' as const },
  { elemen: 'Logam', polariti: 'Yin' as const },
  { elemen: 'Air', polariti: 'Yang' as const },
  { elemen: 'Air', polariti: 'Yin' as const },
];

const CHINESE_TRINES_MAP: Record<string, string[]> = {
  Tikus: ['Naga', 'Monyet', 'Lembu'],
  Lembu: ['Ular', 'Ayam', 'Tikus'],
  Harimau: ['Kuda', 'Anjing', 'Khinzir'],
  Arnab: ['Kambing', 'Khinzir', 'Anjing'],
  Naga: ['Tikus', 'Monyet', 'Ayam'],
  Ular: ['Lembu', 'Ayam', 'Monyet'],
  Kuda: ['Harimau', 'Anjing', 'Kambing'],
  Kambing: ['Arnab', 'Khinzir', 'Kuda'],
  Monyet: ['Tikus', 'Naga', 'Ular'],
  Ayam: ['Lembu', 'Ular', 'Naga'],
  Anjing: ['Harimau', 'Kuda', 'Arnab'],
  Khinzir: ['Arnab', 'Kambing', 'Harimau'],
};

const FENGSHUI_BY_ELEMENT: Record<
  string,
  {
    arahTuah: string;
    elemenHarmoni: string;
    warnaTuah: ZodiacColor[];
    tipRingkas: string;
  }
> = {
  Kayu: {
    arahTuah: 'Timur & Tenggara',
    elemenHarmoni: 'Air & Kayu',
    warnaTuah: [
      { nama: 'Hijau Sage', hex: '#16A34A' },
      { nama: 'Turquoise', hex: '#0D9488' },
      { nama: 'Biru Lembut', hex: '#2563EB' },
    ],
    tipRingkas: 'Tenaga pertumbuhan dan kreativiti — baik untuk memulakan projek, menanam atau memperkemas ruang kerja.',
  },
  Api: {
    arahTuah: 'Selatan',
    elemenHarmoni: 'Kayu & Api',
    warnaTuah: [
      { nama: 'Merah Marun', hex: '#DC2626' },
      { nama: 'Oren Pic', hex: '#EA580C' },
      { nama: 'Ungu Lavender', hex: '#7C3AED' },
    ],
    tipRingkas: 'Tenaga keceriaan, pengiktirafan dan majlis sosial — serlahkan keramahan sambil mengawal tekanan emosi.',
  },
  Tanah: {
    arahTuah: 'Timur Laut & Barat Daya',
    elemenHarmoni: 'Api & Tanah',
    warnaTuah: [
      { nama: 'Kuning Emas', hex: '#D4AF37' },
      { nama: 'Krim Beige', hex: '#D8C3A5' },
      { nama: 'Coklat Hangat', hex: '#7C4D2B' },
    ],
    tipRingkas: 'Tenaga kestabilan dan kesepakatan — sangat sesuai untuk urusan hartanah, pindah rumah dan majlis kekeluargaan.',
  },
  Logam: {
    arahTuah: 'Barat & Barat Laut',
    elemenHarmoni: 'Tanah & Logam',
    warnaTuah: [
      { nama: 'Putih Bersih', hex: '#F8FAFC' },
      { nama: 'Kelabu Perak', hex: '#94A3B8' },
      { nama: 'Emas Lembut', hex: '#EAB308' },
    ],
    tipRingkas: 'Tenaga ketegasan, struktur dan kewangan — sesuai untuk perjanjian kontrak, perakaunan dan menyusun keutamaan.',
  },
  Air: {
    arahTuah: 'Utara',
    elemenHarmoni: 'Logam & Air',
    warnaTuah: [
      { nama: 'Biru Laut', hex: '#2563EB' },
      { nama: 'Hitam Elegan', hex: '#0F172A' },
      { nama: 'Perak', hex: '#94A3B8' },
    ],
    tipRingkas: 'Tenaga kelancaran komunikasi, kebijaksanaan dan perjalanan — sesuai untuk rundingan, musafir dan jaringan sosial.',
  },
};

export interface FengshuiDailyResult {
  haiwanHari: ZodiacEntry;
  elemenHari: string;
  polaritiHari: 'Yang' | 'Yin';
  haiwanClash: ZodiacEntry;
  haiwanSerasi: string[];
  tahunSemasa: ChineseZodiacResult;
  tahunHadapan: ChineseZodiacResult;
  arahTuah: string;
  elemenHarmoni: string;
  warnaTuah: ZodiacColor[];
  tipRingkas: string;
}

export function evaluateFengshuiChineseDaily(isoDate: string): FengshuiDailyResult {
  const parts = parseBirthDate(isoDate) ?? parseBirthDate('2026-12-26')!;
  // Anchor: 2000-01-01 = indeks 54 (Wu-Wu / Kuda Tanah Yang) dalam kitaran 60 Jiazi
  const baseDays = isoToUtcDays('2000-01-01');
  const currentDays = isoToUtcDays(parts.iso);
  const cycle60 = (((currentDays - baseDays + 54) % 60) + 60) % 60;
  const stem = HEAVENLY_STEMS[cycle60 % 10];
  const branchIdx = cycle60 % 12;
  const clashIdx = (branchIdx + 6) % 12;

  const haiwanHari = ZODIAK_DATA.zodiak_cina[branchIdx] ?? ZODIAK_DATA.zodiak_cina[0];
  const haiwanClash = ZODIAK_DATA.zodiak_cina[clashIdx] ?? ZODIAK_DATA.zodiak_cina[6];
  const haiwanSerasi = CHINESE_TRINES_MAP[haiwanHari.nama] ?? ['Naga', 'Monyet'];

  const tahunSemasa = getChineseZodiac(parts.day, parts.month, parts.year);
  // Tahun hadapan merujuk tahun Masihi + 1 (selepas TBC pertengahan tahun, cth. 1 Julai)
  const tahunHadapan = getChineseZodiac(1, 7, parts.year + 1);

  const fs = FENGSHUI_BY_ELEMENT[stem.elemen] ?? FENGSHUI_BY_ELEMENT.Tanah;

  return {
    haiwanHari,
    elemenHari: stem.elemen,
    polaritiHari: stem.polariti,
    haiwanClash,
    haiwanSerasi,
    tahunSemasa,
    tahunHadapan,
    arahTuah: fs.arahTuah,
    elemenHarmoni: fs.elemenHarmoni,
    warnaTuah: fs.warnaTuah,
    tipRingkas: fs.tipRingkas,
  };
}

// --- Ramalan Tahun Duniawi (Gabungan Pati Rahsia + Metafizik + Zodiak Cina) ---
export interface MetafizikYearEnergy {
  nomborAsasTahun: number;
  elemen: ElemenKey;
  tajuk: string;
  temaGlobal: string;
  nasihatPraktikal: string;
}

const METAFIZIK_GLOBAL_YEAR: Record<
  number,
  { tajuk: string; temaGlobal: string; nasihatPraktikal: string }
> = {
  1: {
    tajuk: 'Permulaan Baharu & Kepimpinan',
    temaGlobal:
      'Kitaran baharu 9 tahun bermula — tahun berdikari, cetusan inovasi, pelancaran projek baharu serta ujian keberanian memimpin.',
    nasihatPraktikal:
      'Tetapkan visi 3–5 tahun yang jelas, mulakan tabiat produktif dan elakkan sikap terburu-buru atau ego dalam pasukan.',
  },
  2: {
    tajuk: 'Kerjasama, Diplomasi & Kesabaran',
    temaGlobal:
      'Fasa memperhalus perancangan tahun sebelumnya melalui persepakatan, jaringan sosial, diplomasi dan pengukuhan hubungan.',
    nasihatPraktikal:
      'Bina kolaborasi strategik, dengar pandangan pasangan/rakan kongsi dan elakkan keputusan drastik tanpa rundingan.',
  },
  3: {
    tajuk: 'Kreativiti, Komunikasi & Gerak Pantas',
    temaGlobal:
      'Tenaga ekspresi, media, pemasaran dan pergerakan ekonomi yang rancak; peluang mudah datang melalui komunikasi berkesan.',
    nasihatPraktikal:
      'Fokus menamatkan projek utama yang dimulakan dan kawal perbelanjaan gaya hidup supaya hasil kekal terkumpul.',
  },
  4: {
    tajuk: 'Pembinaan Sistem, Ilmu & Struktur',
    temaGlobal:
      'Tahun menuntut disiplin, perancangan teliti, pengukuhan kewangan jangka panjang dan pelaburan dalam ilmu serta kemahiran.',
    nasihatPraktikal:
      'Susun semula bajet, dokumen, simpanan dan jadual kerja — konsistensi tahun ini membina asas kukuh untuk masa depan.',
  },
  5: {
    tajuk: 'Perubahan, Mobiliti & Pembaharuan',
    temaGlobal:
      'Tahun penuh dinamik, peralihan kerjaya, perjalanan dan penyesuaian pantas terhadap trend baharu.',
    nasihatPraktikal:
      'Kekal fleksibel menerima peluang segar, namun pastikan risiko kewangan dikira secara rasional sebelum bertindak.',
  },
  6: {
    tajuk: 'Keluarga, Tanggungjawab & Rezeki',
    temaGlobal:
      'Fokus kepada keharmonian rumah tangga, pengurusan harta, perkhidmatan masyarakat dan kestabilan kewangan.',
    nasihatPraktikal:
      'Utamakan kebajikan keluarga, kukuhkan simpanan serta urus komitmen jangka panjang dengan amanah.',
  },
  7: {
    tajuk: 'Refleksi, Kerohanian & Analisis Mendalam',
    temaGlobal:
      'Tahun ketenangan batin, penyelidikan, peningkatan kualiti diri dan menyaring perkara yang benar-benar bermakna.',
    nasihatPraktikal:
      'Luangkan masa untuk muhasabah, memperdalam ilmu dan meneliti fakta sebelum membuat pelaburan besar.',
  },
  8: {
    tajuk: 'Pengurusan, Pencapaian & Kuasa Ekonomi',
    temaGlobal:
      'Tahun menuai hasil kerja keras, pengurusan aset, tanggungjawab besar serta peluang kemajuan kerjaya dan perniagaan.',
    nasihatPraktikal:
      'Urus masa dan tekanan dengan bijak, jaga integriti kewangan dan seimbangkan kerjaya dengan kesihatan.',
  },
  9: {
    tajuk: 'Penamat Kitaran, Kebajikan & Wawasan Luas',
    temaGlobal:
      'Penutup kitaran 9 tahun — masa meleraikan beban lama, menyumbang kepada masyarakat dan bersedia ke fasa baharu.',
    nasihatPraktikal:
      'Selesaikan urusan tertangguh, amalkan sifat memaafkan dan rancang hala tuju baharu dengan hati yang lapang.',
  },
};

export interface YearWorldlyOutlook {
  year: number;
  patiRahsia: ReturnType<typeof getWorldlyYearForecast>;
  metafizik: MetafizikYearEnergy;
  zodiakCina: {
    info: ChineseZodiacResult;
    ramalan: ReturnType<typeof getYearlyForecast>;
  };
}

export function getYearWorldlyOutlook(year: number): YearWorldlyOutlook {
  const digitsSum = String(year)
    .split('')
    .reduce((acc, ch) => acc + (Number(ch) || 0), 0);
  const nomborAsasTahun = reduceToSingleDigit(digitsSum);
  const elemen = ELEMEN_BY_NUMBER[nomborAsasTahun] ?? 'Logam/Besi';
  const metaYear = METAFIZIK_GLOBAL_YEAR[nomborAsasTahun] ?? METAFIZIK_GLOBAL_YEAR[1];

  // Rujuk 1 Julai tahun berkenaan supaya mewakili haiwan utama tahun tersebut selepas Tahun Baru Cina
  const zodiakInfo = getChineseZodiac(1, 7, year);
  const ramalanCina = getYearlyForecast(zodiakInfo.entry.id, year);

  return {
    year,
    patiRahsia: getWorldlyYearForecast(year),
    metafizik: {
      nomborAsasTahun,
      elemen,
      ...metaYear,
    },
    zodiakCina: {
      info: zodiakInfo,
      ramalan: ramalanCina,
    },
  };
}

// --- Orkestrasi Penilaian Peristiwa Lengkap ---
export type OverallStatusLevel = 'sangat_baik' | 'sederhana' | 'kurang_sesuai';

export interface ColorSwatchItem {
  nama: string;
  hex: string;
}

export interface PeristiwaEvaluation {
  isoDate: string;
  eventType: EventType;
  eventOption: EventTypeOption;
  tarikhMasihiPenuh: string; // cth: Sabtu, 26 Disember 2026
  tarikhPendek: string; // cth: 26/12/2026
  hariMelayu: HariMelayu;
  hijri: MalaysiaHijriDate;
  weton: WetonResult;
  statusKeseluruhan: {
    level: OverallStatusLevel;
    label: string;
    ringkasan: string;
  };
  ringkasanPantas: {
    majlis: string;
    musafir: string;
    berniagaPindah: string;
    warnaPakaian: {
      harian: WarnaHarianEntry;
      elemenTarikh: ElemenKey;
      asasTarikh: number;
      warnaCadangan: ColorSwatchItem[];
    };
  };
  patiRahsia: {
    statusHijri: HijriDayStatusResult;
    ketika: ReturnType<typeof getKetikaBintangTujuhLengkap>;
    rijalulGhaib: RijalulGhaibResult;
    doaDanPantang: ReturnType<typeof getEventPrayersAndTaboos>;
    penafian: typeof PENAFIAN_KITAB;
  };
  primbon: PrimbonEventResult;
  fengshui: FengshuiDailyResult;
  ramalanTahun: {
    tahunIni: YearWorldlyOutlook;
    tahunHadapan: YearWorldlyOutlook;
  };
}

export function evaluatePeristiwa(
  isoDate: string,
  eventType: EventType = 'umum',
  hijriOffset: HijriOffset = 0,
): PeristiwaEvaluation {
  const parts = parseBirthDate(isoDate) ?? parseBirthDate('2026-12-26')!;
  const eventOption =
    EVENT_TYPE_OPTIONS.find((opt) => opt.id === eventType) ?? EVENT_TYPE_OPTIONS[0];

  const weton = getWeton(parts.iso) ?? getWeton('2026-12-26')!;
  const primbon = evaluatePrimbonEvent(parts.iso) ?? evaluatePrimbonEvent('2026-12-26')!;
  const hijri = toMalaysiaHijri(parts.iso, hijriOffset);
  const statusHijri = getHijriDayStatus(hijri.monthIndex, hijri.day);
  const ketika = getKetikaBintangTujuhLengkap(weton.hari as NamaHari);
  const rijalulGhaib = getRijalulGhaibPosition(hijri.day);
  const doaDanPantang = getEventPrayersAndTaboos(eventType);
  const fengshui = evaluateFengshuiChineseDaily(parts.iso);

  const tarikhMasihiPenuh = `${weton.hari}, ${parts.day} ${BULAN_MASIHI_MELAYU[parts.month - 1]} ${parts.year}`;

  // Warna pakaian disyorkan (Metafizik WARNA_HARIAN + Aura Elemen Tarikh)
  const datePyramid = calculatePyramid(parts.day, parts.month, parts.year);
  const warnaHarian =
    WARNA_HARIAN.find((w) => w.hari === weton.hari) ?? WARNA_HARIAN[0];
  const auraTarikh = WARNA_AURA_BY_ELEMEN[datePyramid.elemen];

  const warnaCadanganMap = new Map<string, ColorSwatchItem>();
  // Masukkan warna harian terlebih dahulu
  warnaHarian.warna.split('/').forEach((rawName, idx) => {
    const nama = rawName.trim();
    const hex = WARNA_HEX[nama] ?? warnaHarian.swatch[idx] ?? '#A78BFA';
    warnaCadanganMap.set(nama, { nama, hex });
  });
  // Tambah warna Wow & Energi daripada elemen tarikh (had 4 swatch bersih)
  [...auraTarikh.wow, ...auraTarikh.energi].forEach((nama) => {
    if (warnaCadanganMap.size < 4 && !warnaCadanganMap.has(nama)) {
      warnaCadanganMap.set(nama, {
        nama,
        hex: WARNA_HEX[nama] ?? '#A78BFA',
      });
    }
  });

  // Kira skor status keseluruhan secara seimbang (Pati Rahsia + Primbon)
  let skor = 0;
  if (statusHijri.status === 'bercahaya') skor += 3;
  else if (statusHijri.status === 'saasah') skor += 1;
  else if (statusHijri.status === 'kelam') skor -= 1;
  else skor -= 2; // batil

  const primbonCheck =
    eventType === 'majlis'
      ? primbon.majlisAkad.sesuai
      : eventType === 'pindah'
        ? primbon.pindahRumah.sesuai
        : eventType === 'berniaga'
          ? primbon.berniaga.sesuai
          : eventType === 'musafir'
            ? primbon.musafir.sesuai
            : primbon.majlisAkad.sesuai || primbon.berniaga.sesuai;

  if (primbonCheck) skor += 2;
  else skor -= 1;

  if (['Khamis', 'Jumaat', 'Rabu', 'Ahad'].includes(weton.hari)) skor += 1;

  let statusKeseluruhan: PeristiwaEvaluation['statusKeseluruhan'];
  if (skor >= 3) {
    statusKeseluruhan = {
      level: 'sangat_baik',
      label: 'Sangat Baik / Bercahaya',
      ringkasan: `Tarikh ${hijri.formatted} (${weton.hari} ${weton.pasaran}) berada dalam fasa harmoni untuk ${eventOption.shortLabel.toLowerCase()}. Pilih jam Ketika terbaik untuk memulakan urusan.`,
    };
  } else if (skor >= 0) {
    statusKeseluruhan = {
      level: 'sederhana',
      label: 'Sederhana / Berhati-hati',
      ringkasan: `Tarikh ini sesuai diteruskan dengan perancangan rapi dan doa. Rujuk jam Ketika Musytari, Zuhrah atau Utarid untuk kelancaran ${eventOption.shortLabel.toLowerCase()}.`,
    };
  } else {
    statusKeseluruhan = {
      level: 'kurang_sesuai',
      label: 'Kurang Sesuai / Kelam',
      ringkasan: `Menurut rujukan tradisi (${statusHijri.label}), tarikh ini memerlukan lebih kewaspadaan. Pertimbangkan tarikh alternatif jika masih fleksibel, atau pilih jam Ketika terbaik.`,
    };
  }

  // Ringkasan 1 baris bagi 3 kategori utama
  const ringkasanMajlis =
    statusHijri.status === 'bercahaya' && primbon.majlisAkad.sesuai
      ? `Sangat digalakkan — Hari Bercahaya & Neptu ${weton.neptuJumlah} mantap untuk akad atau keraian.`
      : primbon.majlisAkad.sesuai
        ? `Sesuai dari segi Neptu (${weton.neptuJumlah}); pilih waktu Zuhrah atau Musytari pada jadual Ketika.`
        : `Sederhana — utamakan kesepakatan keluarga dan mulakan akad pada jam Zuhrah/Musytari.`;

  const ringkasanMusafir = primbon.musafir.sesuai
    ? `Baik untuk perjalanan (${weton.hari} ${weton.pasaran}) · Rijalul Ghaib di arah ${rijalulGhaib.arah}.`
    : `Berhati-hati di perjalanan · Mulakan dengan doa musafir & perhatikan arah Rijalul Ghaib (${rijalulGhaib.arah}).`;

  const ringkasanBerniagaPindah =
    primbon.berniaga.sesuai && primbon.pindahRumah.sesuai
      ? `Serasi untuk mula berniaga, tandatangan kontrak dan pindah rumah (Neptu ${weton.neptuJumlah}).`
      : primbon.berniaga.sesuai
        ? `Baik untuk berniaga/kontrak; bagi pindah rumah, mulakan dengan doa kesyukuran & jam Musytari.`
        : primbon.pindahRumah.sesuai
          ? `Baik untuk pindah rumah; bagi kontrak/niaga, semak terma dengan teliti pada jam Utarid/Musytari.`
          : `Sesuai untuk perancangan & semakan rapi; pilih jam Utarid atau Musytari untuk langkah rasmi.`;

  return {
    isoDate: parts.iso,
    eventType,
    eventOption,
    tarikhMasihiPenuh,
    tarikhPendek: parts.formatted,
    hariMelayu: weton.hari,
    hijri,
    weton,
    statusKeseluruhan,
    ringkasanPantas: {
      majlis: ringkasanMajlis,
      musafir: ringkasanMusafir,
      berniagaPindah: ringkasanBerniagaPindah,
      warnaPakaian: {
        harian: warnaHarian,
        elemenTarikh: datePyramid.elemen,
        asasTarikh: datePyramid.O,
        warnaCadangan: Array.from(warnaCadanganMap.values()),
      },
    },
    patiRahsia: {
      statusHijri,
      ketika,
      rijalulGhaib,
      doaDanPantang,
      penafian: PENAFIAN_KITAB,
    },
    primbon,
    fengshui,
    ramalanTahun: {
      tahunIni: getYearWorldlyOutlook(parts.year),
      tahunHadapan: getYearWorldlyOutlook(parts.year + 1),
    },
  };
}
