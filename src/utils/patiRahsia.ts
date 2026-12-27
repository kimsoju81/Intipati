import patiRahsiaData from '../data/patiRahsia.json';
import {
  PENAFIAN_KITAB,
  WORLDLY_YEAR_FORECASTS,
  ZUHAL_ELEMENT_BALANCE,
  HIJRI_MONTH_DAYS,
  VERIFIED_PRAYERS,
  TRADITIONAL_REMEDIES_AND_TABOOS,
  type WorldlyYearForecastEntry,
  type ZuhalElementNote,
  type DaySegment,
  type HijriMonthDaysEntry,
  type VerifiedPrayerEntry,
  type TraditionalRemedyEntry,
} from '../data/patiRahsiaTambahan';

export interface AbjadBreakdownItem {
  hurufAsal: string;
  hurufPadanan: string;
  nama: string;
  nilai: number;
  sumber: 'Arab/Jawi' | 'Rumi';
}

export interface AbjadResult {
  input: string;
  jumlah: number;
  pecahan: AbjadBreakdownItem[];
  diabaikan: string[];
}

const ARABIC_NORMALIZE: Record<string, string> = {
  ا: 'أ',
  إ: 'أ',
  آ: 'أ',
  ٱ: 'أ',
  ة: 'ه',
  ى: 'ي',
  ؤ: 'و',
  ئ: 'ي',
};

// Padanan huruf Jawi Melayu tambahan kepada Arab asas mengikut catatan ms. 143
const JAWI_MAP: Record<string, { target: string; nama: string }> = {
  چ: { target: 'ش', nama: 'Cha → Syin' },
  ڈ: { target: 'د', nama: 'Dal Melayu → Dal' },
  ڠ: { target: 'ن', nama: 'Nga → Nun [perlu semakan manual]' },
  ڤ: { target: 'ف', nama: 'Pa → Fa' },
  ݢ: { target: 'ك', nama: 'Ga → Kaf [perlu semakan manual]' },
  ګ: { target: 'ك', nama: 'Ga → Kaf [perlu semakan manual]' },
  ڽ: { target: 'ي', nama: 'Nya → Ya' },
  ۏ: { target: 'ب', nama: 'Va → Ba' },
};

const BY_ARABIC = new Map<string, (typeof patiRahsiaData.abjad_hijaiyah)[number]>();
const BY_RUMI = new Map<string, (typeof patiRahsiaData.abjad_hijaiyah)[number]>();

for (const item of patiRahsiaData.abjad_hijaiyah) {
  BY_ARABIC.set(item.huruf, item);
  for (const r of item.padanan_rumi) {
    BY_RUMI.set(r.toLowerCase(), item);
  }
}

export function calculateAbjad(rawName: string): AbjadResult {
  const input = rawName.trim();
  const pecahan: AbjadBreakdownItem[] = [];
  const diabaikan: string[] = [];
  let jumlah = 0;

  // Buang baris / harakat Arab sebelum mengira
  const stripped = input.replace(/[\u064B-\u065F\u0670\u0640]/g, '');

  for (const ch of stripped) {
    if (/\s|['’`\-.,/()]/.test(ch)) continue;

    // Semak huruf Jawi Melayu khas dahulu
    const jawi = JAWI_MAP[ch];
    if (jawi) {
      const targetEntry = BY_ARABIC.get(jawi.target);
      if (targetEntry) {
        pecahan.push({
          hurufAsal: ch,
          hurufPadanan: targetEntry.huruf,
          nama: jawi.nama,
          nilai: targetEntry.nilai,
          sumber: 'Arab/Jawi',
        });
        jumlah += targetEntry.nilai;
        continue;
      }
    }

    const normalized = ARABIC_NORMALIZE[ch] ?? ch;
    const arabEntry = BY_ARABIC.get(normalized);
    if (arabEntry) {
      pecahan.push({
        hurufAsal: ch,
        hurufPadanan: arabEntry.huruf,
        nama: arabEntry.nama,
        nilai: arabEntry.nilai,
        sumber: 'Arab/Jawi',
      });
      jumlah += arabEntry.nilai;
      continue;
    }

    const rumiEntry = BY_RUMI.get(ch.toLowerCase());
    if (rumiEntry) {
      pecahan.push({
        hurufAsal: ch,
        hurufPadanan: rumiEntry.huruf,
        nama: rumiEntry.nama,
        nilai: rumiEntry.nilai,
        sumber: 'Rumi',
      });
      jumlah += rumiEntry.nilai;
      continue;
    }

    diabaikan.push(ch);
  }

  return { input, jumlah, pecahan, diabaikan };
}

export function calculateBuruj(sumName: number, sumMother: number) {
  const total = sumName + sumMother;
  if (total <= 0) return null;
  const baki = total % 12 === 0 ? 12 : total % 12;
  const info =
    patiRahsiaData.buruj_dan_tabiat.find((item) => item.baki === baki) ??
    patiRahsiaData.buruj_dan_tabiat[0];
  return { total, baki, info };
}

export const RASI_8_DESC: Record<number, { status: string; huraian: string }> = {
  1: { status: 'Baik & Bertuah', huraian: 'Menunjukkan permulaan yang baik serta potensi rezeki dan keberuntungan.' },
  2: { status: 'Harmoni & Berzuriat', huraian: 'Rasi yang menyarankan keserasian dan potensi zuriat yang baik.' },
  3: { status: 'Kurang Sesuai', huraian: 'Perlu lebih kesabaran dan musyawarah sebelum membuat keputusan besar.' },
  4: { status: 'Perlu Pertimbangan', huraian: 'Disaran menilai persefahaman dan persediaan rumah tangga dengan teliti.' },
  5: { status: 'Sukar di Awal', huraian: 'Permulaan mungkin mencabar namun boleh bertambah baik dengan kesabaran.' },
  6: { status: 'Dikasihi & Mulia', huraian: 'Berpotensi disenangi keluarga, masyarakat serta mendapat sokongan yang baik.' },
  7: { status: 'Serasi & Bahagia', huraian: 'Petanda keserasian yang menyenangkan dan kehidupan yang saling melengkapi.' },
  8: { status: 'Subur & Berkembang', huraian: 'Melambangkan keluarga yang berkembang dan sokongan ramai ahli.' },
};

export const RASI_9_DESC: Record<number, { status: string; huraian: string }> = {
  1: { status: 'Baik Tetapi Perlu Dijaga', huraian: 'Perlu usaha berterusan supaya hubungan kekal kukuh dan berpanjangan.' },
  2: { status: 'Berkat & Harmoni', huraian: 'Menunjukkan kebaikan dan ketenteraman dalam hubungan keluarga.' },
  3: { status: 'Mula Sukar, Akhir Bahagia', huraian: 'Cabaran awal berakhir dengan persefahaman dan kesenangan.' },
  4: { status: 'Perlu Keteguhan', huraian: 'Menuntut komunikasi terbuka agar ikatan tidak mudah terlerai.' },
  5: { status: 'Membawa Kebaikan', huraian: 'Rasi yang positif bagi kestabilan dan ketenangan bersama.' },
  6: { status: 'Kurang Sesuai', huraian: 'Perlu berhati-hati mengurus emosi dan perbezaan pendapat.' },
  7: { status: 'Baik & Sejahtera', huraian: 'Melambangkan keserasian serta sokongan dalam mencari kebaikan.' },
  8: { status: 'Waspada Salah Faham', huraian: 'Elakkan prasangka dan iri hati supaya hubungan sentiasa tenang.' },
  9: { status: 'Ujian Kesabaran', huraian: 'Menuntut ketabahan mengurus cabaran ekonomi dan emosi.' },
};

export function calculateRasi(sumFirst: number, sumSecond: number) {
  const total = sumFirst + sumSecond;
  if (total <= 0) return null;
  const totalDenganTujuh = total + 7;
  const baki8 = totalDenganTujuh % 8 === 0 ? 8 : totalDenganTujuh % 8;
  const baki9 = total % 9 === 0 ? 9 : total % 9;
  return {
    total,
    totalDenganTujuh,
    baki8,
    baki9,
    info8: RASI_8_DESC[baki8],
    info9: RASI_9_DESC[baki9],
  };
}

export type NamaHari = 'Ahad' | 'Isnin' | 'Selasa' | 'Rabu' | 'Khamis' | 'Jumaat' | 'Sabtu';

const JAM_LABELS = [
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

export function getKetikaBintangTujuh(hari: NamaHari) {
  const map = patiRahsiaData.permulaan_hari_bintang as Record<string, number | string>;
  const startIndex = Number(map[hari] ?? 0);
  const bintang = patiRahsiaData.turutan_bintang_tujuh;
  return JAM_LABELS.map((masa, idx) => {
    const planet = bintang[(startIndex + idx) % bintang.length];
    return {
      jamKe: idx + 1,
      masa,
      ...planet,
    };
  });
}

export type PatiUnsur = 'Api' | 'Tanah' | 'Angin' | 'Air';

function extractUnsur(tabiat: string): PatiUnsur {
  const lower = tabiat.toLowerCase();
  if (lower.includes('api')) return 'Api';
  if (lower.includes('tanah')) return 'Tanah';
  if (lower.includes('angin')) return 'Angin';
  return 'Air';
}

export function calculateBirthDateBuruj(day: number, month: number, year: number) {
  const total = Math.max(1, day + month + year);
  const baki = total % 12 === 0 ? 12 : total % 12;
  const entry =
    patiRahsiaData.buruj_dan_tabiat.find((item) => item.baki === baki) ??
    patiRahsiaData.buruj_dan_tabiat[0];
  return {
    ...entry,
    total,
    unsur: extractUnsur(entry.tabiat),
  };
}

export interface PatiCoupleInput {
  userName?: string;
  userDob: { day: number; month: number; year: number };
  partnerName?: string;
  partnerDob: { day: number; month: number; year: number };
}

export interface PatiCoupleResult {
  method: 'abjad_dan_tarikh' | 'tarikh_sahaja';
  methodLabel: string;
  userAbjad: AbjadResult | null;
  partnerAbjad: AbjadResult | null;
  rasi: ReturnType<typeof calculateRasi> | null;
  userBuruj: ReturnType<typeof calculateBirthDateBuruj>;
  partnerBuruj: ReturnType<typeof calculateBirthDateBuruj>;
  userUnsur: PatiUnsur;
  partnerUnsur: PatiUnsur;
  skor: number;
  status: string;
  ringkasan: string;
  kekuatan: string;
  cabaran: string;
  nasihat: string;
}

const UNSUR_PAIR_MATRIX: Record<string, { score: number; kekuatan: string; cabaran: string; nasihat: string }> = {
  'Api-Api': {
    score: 74,
    kekuatan: 'Semangat, keberanian, dan cita-cita yang tinggi memudahkan kedua-duanya menggerakkan visi bersama.',
    cabaran: 'Kedua-dua berwatak tegas dan mudah panas hati apabila pendapat bertembung.',
    nasihat: 'Amalkan sikap bertolak ansur dan beri ruang bertenang sebelum menyelesaikan perselisihan.',
  },
  'Api-Angin': {
    score: 88,
    kekuatan: 'Unsur Angin menghidupkan semangat Api — komunikasi aktif, idea segar, dan saling menyokong cita-cita.',
    cabaran: 'Perancangan adakalanya terlalu cepat tanpa memikirkan kestabilan jangka panjang.',
    nasihat: 'Seimbangkan impian besar dengan disiplin kewangan dan rutin keluarga yang teratur.',
  },
  'Api-Tanah': {
    score: 68,
    kekuatan: 'Tanah menstabilkan gerak cepat Api dan membantu mengubah cita-cita menjadi hasil yang nyata.',
    cabaran: 'Rentak kehidupan berbeza; Api gemar perubahan manakala Tanah mengutamakan keselamatan.',
    nasihat: 'Hargai tempo masing-masing dan tetapkan sasaran bersama secara bertahap.',
  },
  'Api-Air': {
    score: 60,
    kekuatan: 'Gabungan kontras yang saling melengkapi apabila matang: ketegasan Api dan kelembutan Air.',
    cabaran: 'Perbezaan reaksi emosi mudah mencetuskan salah faham jika tidak diurus dengan sabar.',
    nasihat: 'Utamakan tutur kata lembut, elakkan sindiran, dan bina kepercayaan melalui tindakan konsisten.',
  },
  'Tanah-Tanah': {
    score: 84,
    kekuatan: 'Asas hubungan sangat stabil, praktikal, setia, dan berfokus kepada keselamatan keluarga.',
    cabaran: 'Rutinan harian boleh terasa terlalu mendatar atau sukar menerima perubahan baharu.',
    nasihat: 'Selitkan aktiviti santai dan ruang mencuba pengalaman baharu bersama secara berkala.',
  },
  'Tanah-Air': {
    score: 90,
    kekuatan: 'Air menyuburkan Tanah — hubungan tenang, penuh kasih sayang, dan saling menjaga kebajikan.',
    cabaran: 'Kecenderungan memendam perasaan demi menjaga keharmonian boleh menimbun tekanan senyap.',
    nasihat: 'Galakkan komunikasi terbuka yang jujur sebelum isu kecil menjadi berat.',
  },
  'Tanah-Angin': {
    score: 64,
    kekuatan: 'Angin membawa perspektif baharu manakala Tanah memastikan langkah kekal berpijak di bumi nyata.',
    cabaran: 'Angin cenderung bebas dan berubah arah sementara Tanah mahukan kepastian.',
    nasihat: 'Sepakati komitmen utama sambil memberi kebebasan sihat untuk minat masing-masing.',
  },
  'Angin-Angin': {
    score: 79,
    kekuatan: 'Keserasian pemikiran yang lancar, suka berbincang, dan saling memahami dunia sosial.',
    cabaran: 'Kurang peneguhan emosi mendalam atau mudah tertunda dalam urusan praktikal.',
    nasihat: 'Luangkan masa khusus untuk perbualan hati ke hati dan jadualkan keutamaan rumah tangga.',
  },
  'Angin-Air': {
    score: 72,
    kekuatan: 'Gabungan intuisi Air dan kepandaian Angin membentuk pasangan yang kreatif dan empati.',
    cabaran: 'Air lebih sensitif terhadap nada bicara manakala Angin sering bercakap secara rasional semata-mata.',
    nasihat: 'Imbangi logik dengan kepekaan perasaan semasa membuat keputusan bersama.',
  },
  'Air-Air': {
    score: 82,
    kekuatan: 'Kepekaan batin yang tinggi, mudah memahami emosi pasangan tanpa banyak kata.',
    cabaran: 'Suasana hati boleh turun naik serentak apabila berdepan tekanan luar.',
    nasihat: 'Kekalkan sempadan emosi yang sihat, bersikap optimis, dan saling mengingatkan ke arah ketenangan.',
  },
};

function getUnsurPairInfo(a: PatiUnsur, b: PatiUnsur) {
  return (
    UNSUR_PAIR_MATRIX[`${a}-${b}`] ??
    UNSUR_PAIR_MATRIX[`${b}-${a}`] ??
    UNSUR_PAIR_MATRIX['Tanah-Air']
  );
}

export function evaluatePatiCouple(input: PatiCoupleInput): PatiCoupleResult {
  const cleanUser = (input.userName ?? '').trim();
  const cleanPartner = (input.partnerName ?? '').trim();

  const userAbjadRaw = cleanUser ? calculateAbjad(cleanUser) : null;
  const partnerAbjadRaw = cleanPartner ? calculateAbjad(cleanPartner) : null;
  const hasAbjad = Boolean(userAbjadRaw && partnerAbjadRaw && userAbjadRaw.jumlah > 0 && partnerAbjadRaw.jumlah > 0);

  const userBuruj = calculateBirthDateBuruj(input.userDob.day, input.userDob.month, input.userDob.year);
  const partnerBuruj = calculateBirthDateBuruj(input.partnerDob.day, input.partnerDob.month, input.partnerDob.year);
  const userUnsur = userBuruj.unsur;
  const partnerUnsur = partnerBuruj.unsur;

  const pairInfo = getUnsurPairInfo(userUnsur, partnerUnsur);
  const rasi = hasAbjad && userAbjadRaw && partnerAbjadRaw ? calculateRasi(userAbjadRaw.jumlah, partnerAbjadRaw.jumlah) : null;

  let skor = pairInfo.score;
  if (rasi) {
    const rasi8Positive = [1, 2, 6, 7, 8].includes(rasi.baki8);
    const rasi9Positive = [2, 3, 5, 7].includes(rasi.baki9);
    const rasi8Negative = [3, 4].includes(rasi.baki8);
    const rasi9Negative = [6, 8, 9].includes(rasi.baki9);

    if (rasi8Positive) skor += 5;
    if (rasi8Negative) skor -= 8;
    if (rasi9Positive) skor += 5;
    if (rasi9Negative) skor -= 7;
  }

  skor = Math.max(40, Math.min(96, skor));

  let status = 'Perlu Penyesuaian';
  if (skor >= 85) status = 'Sangat Serasi';
  else if (skor >= 75) status = 'Serasi & Harmoni';
  else if (skor >= 65) status = 'Sederhana Baik';

  const method: 'abjad_dan_tarikh' | 'tarikh_sahaja' = hasAbjad ? 'abjad_dan_tarikh' : 'tarikh_sahaja';
  const methodLabel = hasAbjad ? 'Abjad + Tarikh Lahir' : 'Tarikh Lahir Sahaja';

  const ringkasan = hasAbjad && rasi
    ? `Gabungan unsur ${userUnsur} (${userBuruj.buruj}) dan ${partnerUnsur} (${partnerBuruj.buruj}) bersama kiraan Rasi 8 (baki ${rasi.baki8}) dan Rasi 9 (baki ${rasi.baki9}) menghasilkan tahap keserasian "${status}" menurut rujukan tradisional Kitab Pati Rahsia (ms. 143 & 179).`
    : `Gabungan unsur tarikh lahir ${userUnsur} (${userBuruj.buruj}) dan ${partnerUnsur} (${partnerBuruj.buruj}) menunjukkan tahap keserasian "${status}". Masukkan kedua-dua nama untuk pengiraan tambahan Rasi 8 & Rasi 9 (Abjad Hijaiyah).`;

  return {
    method,
    methodLabel,
    userAbjad: hasAbjad ? userAbjadRaw : null,
    partnerAbjad: hasAbjad ? partnerAbjadRaw : null,
    rasi,
    userBuruj,
    partnerBuruj,
    userUnsur,
    partnerUnsur,
    skor,
    status,
    ringkasan,
    kekuatan: pairInfo.kekuatan,
    cabaran: pairInfo.cabaran,
    nasihat: pairInfo.nasihat,
  };
}

export function getWorldlyYearForecast(year: number, overrideDayIndex?: number) {
  const safeYear = Number.isFinite(year) ? Math.max(1900, Math.min(2200, Math.trunc(year))) : 2026;
  const isManualOverride = overrideDayIndex !== undefined;
  const dayIndex = isManualOverride
    ? ((overrideDayIndex % 7) + 7) % 7
    : new Date(Date.UTC(safeYear, 0, 1)).getUTCDay();
  const forecast =
    WORLDLY_YEAR_FORECASTS.find((item) => item.dayIndex === dayIndex) ?? WORLDLY_YEAR_FORECASTS[0];

  return {
    year: safeYear,
    dayIndex,
    isManualOverride,
    forecast,
    zuhalNotes: ZUHAL_ELEMENT_BALANCE,
  };
}

export {
  patiRahsiaData,
  PENAFIAN_KITAB,
  WORLDLY_YEAR_FORECASTS,
  ZUHAL_ELEMENT_BALANCE,
  HIJRI_MONTH_DAYS,
  VERIFIED_PRAYERS,
  TRADITIONAL_REMEDIES_AND_TABOOS,
  type WorldlyYearForecastEntry,
  type ZuhalElementNote,
  type DaySegment,
  type HijriMonthDaysEntry,
  type VerifiedPrayerEntry,
  type TraditionalRemedyEntry,
};
