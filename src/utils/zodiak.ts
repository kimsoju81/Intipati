import zodiakRaw from '../data/zodiak_data.json';

export interface ZodiacColor {
  nama: string;
  hex: string;
}

export interface ZodiacEntry {
  id: string;
  nama: string;
  simbol: string;
  elemen: string;
  julat_tarikh: string;
  tahun_berkaitan?: string;
  label_pendek?: string;
  tanda_1?: string;
  tanda_2?: string;
  sempadan_bulan?: number;
  sempadan_hari?: number;
  personaliti_diri: {
    teras: string;
    kekuatan: string;
    kelemahan: string;
  };
  ramalan_jodoh: {
    pasangan_serasi: string;
    gaya_percintaan: string;
    keserasian_intim: string;
  };
  kerjaya: {
    bidang_sesuai: string;
    gaya_bekerja: string;
  };
  pendidikan: {
    gaya_belajar: string;
    jurusan_sesuai: string;
  };
  sosial: string;
  kawan: string;
  musuh: string;
  warna_sesuai: ZodiacColor[];
}

export const ZODIAK_DATA = zodiakRaw as {
  metadata: { tajuk: string; bahasa: string; nota: string };
  zodiak_cina: ZodiacEntry[];
  zodiak_barat: ZodiacEntry[];
  zodiak_cusp: ZodiacEntry[];
};

// Tarikh Tahun Baru Cina (YYYY-MM-DD) dari 1924 hingga 2035 untuk ketepatan zodiak & elemen tahun
const LUNAR_NEW_YEAR_DATES: Record<number, string> = {
  1924: '1924-02-05', 1925: '1925-01-24', 1926: '1926-02-13', 1927: '1927-02-02',
  1928: '1928-01-23', 1929: '1929-02-10', 1930: '1930-01-30', 1931: '1931-02-17',
  1932: '1932-02-06', 1933: '1933-01-26', 1934: '1934-02-14', 1935: '1935-02-04',
  1936: '1936-01-24', 1937: '1937-02-11', 1938: '1938-01-31', 1939: '1939-02-19',
  1940: '1940-02-08', 1941: '1941-01-27', 1942: '1942-02-15', 1943: '1943-02-05',
  1944: '1944-01-25', 1945: '1945-02-13', 1946: '1946-02-02', 1947: '1947-01-22',
  1948: '1948-02-10', 1949: '1949-01-29', 1950: '1950-02-17', 1951: '1951-02-06',
  1952: '1952-01-27', 1953: '1953-02-14', 1954: '1954-02-03', 1955: '1955-01-24',
  1956: '1956-02-12', 1957: '1957-01-31', 1958: '1958-02-18', 1959: '1959-02-08',
  1960: '1960-01-28', 1961: '1961-02-15', 1962: '1962-02-05', 1963: '1963-01-25',
  1964: '1964-02-13', 1965: '1965-02-02', 1966: '1966-01-21', 1967: '1967-02-09',
  1968: '1968-01-30', 1969: '1969-02-17', 1970: '1970-02-06', 1971: '1971-01-27',
  1972: '1972-02-15', 1973: '1973-02-03', 1974: '1974-01-23', 1975: '1975-02-11',
  1976: '1976-01-31', 1977: '1977-02-18', 1978: '1978-02-07', 1979: '1979-01-28',
  1980: '1980-02-16', 1981: '1981-02-05', 1982: '1982-01-25', 1983: '1983-02-13',
  1984: '1984-02-02', 1985: '1985-02-20', 1986: '1986-02-09', 1987: '1987-01-29',
  1988: '1988-02-17', 1989: '1989-02-06', 1990: '1990-01-27', 1991: '1991-02-15',
  1992: '1992-02-04', 1993: '1993-01-23', 1994: '1994-02-10', 1995: '1995-01-31',
  1996: '1996-02-19', 1997: '1997-02-07', 1998: '1998-01-28', 1999: '1999-02-16',
  2000: '2000-02-05', 2001: '2001-01-24', 2002: '2002-02-12', 2003: '2003-02-01',
  2004: '2004-01-22', 2005: '2005-02-09', 2006: '2006-01-29', 2007: '2007-02-18',
  2008: '2008-02-07', 2009: '2009-01-26', 2010: '2010-02-14', 2011: '2011-02-03',
  2012: '2012-01-23', 2013: '2013-02-10', 2014: '2014-01-31', 2015: '2015-02-19',
  2016: '2016-02-08', 2017: '2017-01-28', 2018: '2018-02-16', 2019: '2019-02-05',
  2020: '2020-01-25', 2021: '2021-02-12', 2022: '2022-02-01', 2023: '2023-01-22',
  2024: '2024-02-10', 2025: '2025-01-29', 2026: '2026-02-17', 2027: '2027-02-06',
  2028: '2028-01-26', 2029: '2029-02-13', 2030: '2030-02-03', 2031: '2031-01-23',
  2032: '2032-02-11', 2033: '2033-01-31', 2034: '2034-02-19', 2035: '2035-02-08',
};

const CHINESE_ELEMENTS_BY_LAST_DIGIT: Record<number, string> = {
  0: 'Logam',
  1: 'Logam',
  2: 'Air',
  3: 'Air',
  4: 'Kayu',
  5: 'Kayu',
  6: 'Api',
  7: 'Api',
  8: 'Tanah',
  9: 'Tanah',
};

export interface ChineseZodiacResult {
  entry: ZodiacEntry;
  tahunCina: number;
  elemenTahun: string;
  yinYang: 'Yang' | 'Yin';
  tarikhTbc: string;
  sebelumTbc: boolean;
}

export function getChineseZodiac(
  day: number,
  month: number,
  year: number,
): ChineseZodiacResult {
  const mm = String(month).padStart(2, '0');
  const dd = String(day).padStart(2, '0');
  const iso = `${year}-${mm}-${dd}`;
  const tarikhTbc = LUNAR_NEW_YEAR_DATES[year] ?? `${year}-02-05`;
  const sebelumTbc = iso < tarikhTbc;
  const tahunCina = sebelumTbc ? year - 1 : year;
  const idx = (((tahunCina - 4) % 12) + 12) % 12;
  const entry = ZODIAK_DATA.zodiak_cina[idx] ?? ZODIAK_DATA.zodiak_cina[0];
  const lastDigit = ((tahunCina % 10) + 10) % 10;
  const elemenTahun = CHINESE_ELEMENTS_BY_LAST_DIGIT[lastDigit] ?? 'Kayu';
  const yinYang: 'Yang' | 'Yin' = tahunCina % 2 === 0 ? 'Yang' : 'Yin';

  return {
    entry,
    tahunCina,
    elemenTahun,
    yinYang,
    tarikhTbc,
    sebelumTbc,
  };
}

export function getWesternZodiac(day: number, month: number): ZodiacEntry {
  const md = month * 100 + day;
  let id = 'capricorn';
  if (md >= 321 && md <= 419) id = 'aries';
  else if (md >= 420 && md <= 520) id = 'taurus';
  else if (md >= 521 && md <= 620) id = 'gemini';
  else if (md >= 621 && md <= 722) id = 'cancer';
  else if (md >= 723 && md <= 822) id = 'leo';
  else if (md >= 823 && md <= 922) id = 'virgo';
  else if (md >= 923 && md <= 1022) id = 'libra';
  else if (md >= 1023 && md <= 1121) id = 'scorpio';
  else if (md >= 1122 && md <= 1221) id = 'sagittarius';
  else if (md >= 1222 || md <= 119) id = 'capricorn';
  else if (md >= 120 && md <= 218) id = 'aquarius';
  else if (md >= 219 && md <= 320) id = 'pisces';

  return (
    ZODIAK_DATA.zodiak_barat.find((z) => z.id === id) ??
    ZODIAK_DATA.zodiak_barat[0]
  );
}

// Kira beza hari dalam kalendar tahun bukan lompat untuk semakan ±3 hari peralihan Cusp
function dayOfYearApprox(month: number, day: number): number {
  const dt = Date.UTC(2025, month - 1, day);
  const start = Date.UTC(2025, 0, 1);
  return Math.floor((dt - start) / 86400000);
}

export function getWesternCusp(day: number, month: number): ZodiacEntry | null {
  const d = dayOfYearApprox(month, day);
  for (const cusp of ZODIAK_DATA.zodiak_cusp) {
    if (cusp.sempadan_bulan && cusp.sempadan_hari) {
      const b = dayOfYearApprox(cusp.sempadan_bulan, cusp.sempadan_hari);
      const rawDiff = Math.abs(d - b);
      const wrapDiff = Math.min(rawDiff, 365 - rawDiff);
      if (wrapDiff <= 3) {
        return cusp;
      }
    }
  }
  return null;
}

export interface FullZodiacProfile {
  cina: ChineseZodiacResult;
  barat: ZodiacEntry;
  cusp: ZodiacEntry | null;
}

export function getFullZodiacProfile(
  day: number,
  month: number,
  year: number,
): FullZodiacProfile {
  return {
    cina: getChineseZodiac(day, month, year),
    barat: getWesternZodiac(day, month),
    cusp: getWesternCusp(day, month),
  };
}

// --- Enjin Ramalan Harian Deterministik (Hash/Seed) ---
export interface DailyForecastResult {
  dateString: string;
  aura: string;
  cinta: string;
  kerjaya: string;
  warna: ZodiacColor;
  nasihat: string;
}

const FORECAST_AURA = [
  'Tenaga emosi terasa stabil dan ringan; sangat sesuai untuk merancang langkah mingguan dengan tenang.',
  'Anda lebih peka terhadap suasana sekeliling hari ini — luangkan sedikit ruang rehat minda jika terasa sesak.',
  'Semangat positif meningkat dan memudahkan anda melihat peluang kecil yang sebelum ini terlepas pandang.',
  'Hari yang baik untuk memperlahankan rentak, menyemak semula keutamaan diri dan menjauhi tekanan tidak perlu.',
  'Daya tarikan peribadi sedang menyerlah; kata-kata anda lebih mudah diterima dengan lapang dada.',
  'Perasaan mungkin sedikit berubah-ubah pada waktu pagi, namun kembali jernih selepas berbual dengan insan dipercayai.',
  'Fokus mental berada pada tahap mantap untuk menyelesaikan perkara yang sudah lama tertangguh.',
  'Naluri dalaman terasa lebih tajam — percayai gerak hati yang tenang sebelum membuat keputusan segera.',
];

const FORECAST_CINTA = [
  'Luangkan masa berkualiti tanpa gangguan skrin; perbualan ringkas yang jujur menghangatkan hubungan.',
  'Bagi yang berpasangan, penghargaan kecil memberi kesan besar. Bagi yang masih sendiri, bersikap terbuka kepada kenalan baharu.',
  'Elakkan menyimpan rasa tidak puas hati; nyatakan keperluan emosi dengan nada lembut dan jelas.',
  'Kemesraan berkembang mudah hari ini — sesuai untuk merancang temu janji santai atau berkongsi impian bersama.',
  'Jangan terburu-buru membuat andaian terhadap isyarat pasangan; bertanya secara terus lebih menenangkan hati.',
  'Hari yang baik untuk memaafkan kesilapan kecil lalu dan membina semula suasana saling mempercayai.',
  'Daya tarikan semula jadi membantu anda meninggalkan kesan manis kepada insan yang anda kagumi.',
  'Seimbangkan antara memberi perhatian kepada pasangan dan menjaga ruang rehat peribadi masing-masing.',
];

const FORECAST_KERJAYA = [
  'Tugasan yang memerlukan kreativiti dan idea segar berjalan lancar; catat setiap ilham yang muncul.',
  'Semak semula butiran kewangan atau perjanjian kecil sebelum mengesahkan sebarang bayaran atau komitmen.',
  'Kerjasama berpasukan membuahkan hasil lebih pantas berbanding memikul semua tugasan seorang diri.',
  'Peluang memperkemas rutin kerja terbuka luas; selesaikan kerja keutamaan tinggi pada sebelah pagi.',
  'Hindari perbelanjaan impulsif hari ini dan beri tumpuan kepada simpanan atau perancangan jangka panjang.',
  'Usaha konsisten yang anda lakukan sebelum ini mula menarik perhatian positif daripada rakan sekerja atau pelanggan.',
  'Jika berdepan tugasan rumit, pecahkan kepada langkah kecil supaya lebih mudah diurus tanpa stres.',
  'Sesuai untuk belajar kemahiran baharu, mengemaskini portfolio atau membalas mesej profesional penting.',
];

const FORECAST_NASIHAT = [
  'Mulakan hari dengan niat yang tenang dan minum air secukupnya.',
  'Pilih tiga keutamaan utama sahaja hari ini agar tenaga tidak terbazir.',
  'Dengar lebih banyak daripada membalas terburu-buru dalam perbualan penting.',
  'Raikan kemajuan kecil anda tanpa terlalu membandingkan diri dengan orang lain.',
  'Jaga waktu tidur malam ini supaya fikiran esok lebih segar dan tajam.',
  'Katakan tidak dengan sopan kepada perkara yang melebihi had tenaga anda.',
  'Berikan satu ucapan terima kasih tulus kepada seseorang yang membantu anda.',
  'Simpan sedikit masa senyap untuk muhasabah dan menyusun semula fokus.',
];

const FORECAST_COLORS: ZodiacColor[] = [
  { nama: 'Lavender Lembut', hex: '#A78BFA' },
  { nama: 'Hijau Sage', hex: '#6EE7B7' },
  { nama: 'Oren Pic', hex: '#FDBA74' },
  { nama: 'Biru Langit', hex: '#38BDF8' },
  { nama: 'Krim Mutiara', hex: '#FDE68A' },
  { nama: 'Merah Jambu Debu', hex: '#F472B6' },
  { nama: 'Turquoise Tenang', hex: '#2DD4BF' },
  { nama: 'Kelabu Perak', hex: '#94A3B8' },
];

function hashSeed(str: string): number {
  let hash = 2166136261;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function getLocalIsoDate(offsetDays = 0): string {
  const now = new Date();
  now.setDate(now.getDate() + offsetDays);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDailyForecast(
  zodiacId: string,
  dateString: string,
): DailyForecastResult {
  const h1 = hashSeed(`${zodiacId}|${dateString}|aura`);
  const h2 = hashSeed(`${zodiacId}|${dateString}|cinta`);
  const h3 = hashSeed(`${zodiacId}|${dateString}|kerjaya`);
  const h4 = hashSeed(`${zodiacId}|${dateString}|warna`);
  const h5 = hashSeed(`${zodiacId}|${dateString}|nasihat`);

  return {
    dateString,
    aura: FORECAST_AURA[h1 % FORECAST_AURA.length],
    cinta: FORECAST_CINTA[h2 % FORECAST_CINTA.length],
    kerjaya: FORECAST_KERJAYA[h3 % FORECAST_KERJAYA.length],
    warna: FORECAST_COLORS[h4 % FORECAST_COLORS.length],
    nasihat: FORECAST_NASIHAT[h5 % FORECAST_NASIHAT.length],
  };
}

// --- Keserasian Pasangan Zodiak Barat (termasuk Hibrid) & Cina ---
export interface ZodiacCompatibilityResult {
  male: FullZodiacProfile;
  female: FullZodiacProfile;
  statusBarat: 'Sangat Serasi' | 'Saling Melengkapi' | 'Perlu Penyesuaian';
  statusCina: 'Sangat Serasi' | 'Harmoni' | 'Perlu Komunikasi';
  skor: number;
  komunikasi: string;
  emosi: string;
  gaya_hidup: string;
  kerjaya: string;
  keserasian_intim: string;
  potensi_konflik: string;
  nasihat_keharmonian: string;
}

const WESTERN_COMPAT_MAP: Record<string, Record<string, 'Sangat Serasi' | 'Saling Melengkapi' | 'Perlu Penyesuaian'>> = {
  Api: { Api: 'Sangat Serasi', Angin: 'Sangat Serasi', Tanah: 'Saling Melengkapi', Air: 'Perlu Penyesuaian' },
  Angin: { Angin: 'Sangat Serasi', Api: 'Sangat Serasi', Air: 'Saling Melengkapi', Tanah: 'Perlu Penyesuaian' },
  Tanah: { Tanah: 'Sangat Serasi', Air: 'Sangat Serasi', Api: 'Saling Melengkapi', Angin: 'Perlu Penyesuaian' },
  Air: { Air: 'Sangat Serasi', Tanah: 'Sangat Serasi', Angin: 'Saling Melengkapi', Api: 'Perlu Penyesuaian' },
};

const CHINESE_TRINES: string[][] = [
  ['Tikus', 'Naga', 'Monyet'],
  ['Lembu', 'Ular', 'Ayam'],
  ['Harimau', 'Kuda', 'Anjing'],
  ['Arnab', 'Kambing', 'Khinzir'],
];

const CHINESE_CLASH: Array<[string, string]> = [
  ['Tikus', 'Kuda'],
  ['Lembu', 'Kambing'],
  ['Harimau', 'Monyet'],
  ['Arnab', 'Ayam'],
  ['Naga', 'Anjing'],
  ['Ular', 'Khinzir'],
];

function evaluateChinesePair(a: string, b: string): 'Sangat Serasi' | 'Harmoni' | 'Perlu Komunikasi' {
  if (a === b) return 'Harmoni';
  if (CHINESE_TRINES.some((group) => group.includes(a) && group.includes(b))) {
    return 'Sangat Serasi';
  }
  if (CHINESE_CLASH.some(([x, y]) => (x === a && y === b) || (x === b && y === a))) {
    return 'Perlu Komunikasi';
  }
  return 'Harmoni';
}

export function parseIsoDate(
  iso: string,
): { day: number; month: number; year: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const dt = new Date(Date.UTC(year, month - 1, day));
  if (
    dt.getUTCFullYear() !== year ||
    dt.getUTCMonth() !== month - 1 ||
    dt.getUTCDate() !== day
  ) {
    return null;
  }
  return { day, month, year };
}

export function evaluateZodiacCompatibility(
  male: { day: number; month: number; year: number },
  female: { day: number; month: number; year: number },
): ZodiacCompatibilityResult {
  const mProf = getFullZodiacProfile(male.day, male.month, male.year);
  const fProf = getFullZodiacProfile(female.day, female.month, female.year);

  const statusBarat =
    WESTERN_COMPAT_MAP[mProf.barat.elemen]?.[fProf.barat.elemen] ??
    'Saling Melengkapi';
  const statusCina = evaluateChinesePair(mProf.cina.entry.nama, fProf.cina.entry.nama);

  const maleLabel = mProf.cusp
    ? `${mProf.barat.nama} (Hibrid ${mProf.cusp.label_pendek})`
    : mProf.barat.nama;
  const femaleLabel = fProf.cusp
    ? `${fProf.barat.nama} (Hibrid ${fProf.cusp.label_pendek})`
    : fProf.barat.nama;

  const komunikasi =
    statusBarat === 'Sangat Serasi'
      ? `Elemen ${mProf.barat.elemen} (${maleLabel}) dan ${fProf.barat.elemen} (${femaleLabel}) memudahkan perbualan mengalir semula jadi. Anda cepat memahami maksud tersirat serta mudah berbincang secara terbuka.`
      : statusBarat === 'Saling Melengkapi'
      ? `Gabungan ${mProf.barat.elemen} dan ${fProf.barat.elemen} membawa perspektif berbeza dalam komunikasi. Seorang cenderung memberi ilham pantas sementara seorang lagi menapis dengan pertimbangan praktikal.`
      : `Perbezaan rentak antara ${mProf.barat.elemen} (${maleLabel}) dan ${fProf.barat.elemen} (${femaleLabel}) memerlukan sedikit kesabaran mendengar tanpa menyampuk agar setiap perbincangan kekal harmoni.`;

  const emosi =
    statusCina === 'Sangat Serasi'
      ? `Dalam Zodiak Cina, ${mProf.cina.entry.nama} dan ${fProf.cina.entry.nama} berada dalam kumpulan sekutu semula jadi (trine). Kedua-duanya mudah saling menyokong dan memahami keperluan emosi masing-masing.`
      : statusCina === 'Harmoni'
      ? `Gabungan ${mProf.cina.entry.nama} dan ${fProf.cina.entry.nama} cukup seimbang dari segi emosi. Keikhlasan dan penghargaan harian menjaga hubungan agar sentiasa hangat serta tenteram.`
      : `${mProf.cina.entry.nama} dan ${fProf.cina.entry.nama} mempunyai tindak balas emosi yang berbeza. Kunci kestabilan adalah bertenang seketika sebelum membalas kata semasa perselisihan kecil.`;

  const gaya_hidup = `Gabungan rutin antara elemen ${mProf.cina.elemenTahun} (${mProf.cina.entry.nama}) dan ${fProf.cina.elemenTahun} (${fProf.cina.entry.nama}) membentuk rentak harian yang unik. Susun semula waktu santai, kewangan dan rancangan percutian supaya kedua-dua keperluan kebebasan serta kestabilan dapat dipenuhi bersama.`;

  const keserasian_intim =
    statusBarat === 'Sangat Serasi'
      ? `Tarikan antara ${maleLabel} dan ${femaleLabel} cenderung hangat dan spontan. Komunikasi jujur mengenai rentak, keselesaan dan masa berkualiti memperkukuh keintiman emosi serta fizikal dalam jangka panjang.`
      : statusBarat === 'Saling Melengkapi'
      ? `Gabungan dua gaya berbeza memberi peluang saling meneroka. Apabila pihak yang lebih aktif menghormati masa selesa pasangan, keintiman menjadi lebih mendalam, tenang dan memuaskan kedua-dua pihak.`
      : `Kunci keserasian intim antara ${maleLabel} dan ${femaleLabel} ialah rasa selamat emosi serta kelembutan tanpa tekanan. Perbualan terbuka tentang kehendak dan batasan membantu membina kepercayaan erat.`;

  const baratBonus =
    statusBarat === 'Sangat Serasi'
      ? 20
      : statusBarat === 'Saling Melengkapi'
        ? 12
        : 5;
  const cinaBonus =
    statusCina === 'Sangat Serasi'
      ? 18
      : statusCina === 'Harmoni'
        ? 10
        : 4;
  const cuspBonus = mProf.cusp || fProf.cusp ? 3 : 0;
  const seedBonus =
    hashSeed(
      `${mProf.barat.id}|${fProf.barat.id}|${mProf.cina.entry.id}|${fProf.cina.entry.id}`,
    ) % 4;
  const skor = Math.min(96, Math.max(55, 55 + baratBonus + cinaBonus + cuspBonus + seedBonus));

  const kerjaya =
    statusBarat === 'Sangat Serasi'
      ? `${mProf.barat.nama} (${mProf.barat.elemen}) dan ${fProf.barat.nama} (${fProf.barat.elemen}) mudah menyusun matlamat kewangan dan menyokong cita-cita kerjaya masing-masing. Pembahagian tugas harian terasa semula jadi kerana rentak kerja kedua-duanya seiring.`
      : statusBarat === 'Saling Melengkapi'
        ? `Gandingan ini sangat berkesan dalam gaya hidup dan kerjaya apabila seorang memacu visi besar sementara seorang lagi menjaga kestabilan perancangan. Pastikan perbelanjaan bersama dan masa rehat diimbangi secara terbuka.`
        : `Perbezaan tempo kerjaya antara ${mProf.barat.nama} dan ${fProf.barat.nama} menuntut perancangan rutin yang jelas. Tetapkan keutamaan keluarga dan bajet bulanan supaya tekanan kerja tidak terbawa ke rumah.`;

  const potensi_konflik =
    statusBarat === 'Perlu Penyesuaian' || statusCina === 'Perlu Komunikasi'
      ? `Konflik mudah timbul apabila kedua-duanya bertegas dengan cara sendiri atau menangguhkan perbincangan isu kecil hingga menjadi beban emosi. Elakkan nada menyindir dan beri ruang bertenang sebelum menyelesaikan salah faham.`
      : `Salah faham kecil biasanya berpunca daripada jangkaan yang tidak dinyatakan secara terus terang. Walaupun asas keserasian kuat, pastikan setiap keputusan penting dipersetujui bersama tanpa mengandaikan pasangan sudah faham.`;

  const nasihat_keharmonian = `Amalkan komunikasi lembut dan konsisten, raikan perbezaan elemen ${mProf.barat.elemen}–${fProf.barat.elemen} sebagai kekuatan, dan luangkan masa berkualiti tanpa gangguan skrin sekurang-kurangnya seminggu sekali untuk mengukuhkan kepercayaan serta rasa selamat bersama.`;

  return {
    male: mProf,
    female: fProf,
    statusBarat,
    statusCina,
    skor,
    komunikasi,
    emosi,
    gaya_hidup,
    kerjaya,
    keserasian_intim,
    potensi_konflik,
    nasihat_keharmonian,
  };
}

export interface YearlyForecastResult {
  year: number;
  temaUtama: string;
  kerjayaKewangan: string;
  hubunganJodoh: string;
  kesihatanTenaga: string;
  nasihatTahunan: string;
}

const YEARLY_THEMES = [
  'Pembaharuan Diri & Pembukaan Peluang Baharu',
  'Pengukuhan Asas Kewangan & Kematangan Emosi',
  'Kreativiti, Jaringan Sosial & Kerjasama Bermakna',
  'Disiplin Strategik & Pencapaian Jangka Panjang',
  'Transformasi Berani & Pengembaraan Ilmu',
  'Keharmonian Keluarga, Kasih Sayang & Keseimbangan',
  'Refleksi Mendalam, Ketajaman Intuisi & Fokus',
  'Kepimpinan, Kemajuan Kerjaya & Pengiktirafan',
];

const YEARLY_CAREER = [
  'Tahun yang sesuai untuk merancang pelaburan ilmu dan kemahiran baharu. Elakkan keputusan kewangan terburu-buru; utamakan simpanan kecemasan dan semakan bajet berkala.',
  'Peluang peningkatan peranan atau projek kerjasama semakin terbuka pada pertengahan tahun. Susun jadual kerja yang teratur supaya hasil usaha mudah dihargai pihak atasan atau pelanggan.',
  'Aliran kewangan cenderung stabil apabila anda fokus pada kekuatan teras. Semak semula komitmen bulanan dan elakkan perbelanjaan mengikut emosi atau tekanan sosial.',
  'Tahun yang menggalakkan penstrukturan semula strategi kerjaya dan sumber pendapatan sampingan yang mampan. Rangkaian kenalan lama berpotensi membawa pintu rezeki baharu.',
  'Kreativiti dan keupayaan menyelesaikan masalah menjadi aset utama anda tahun ini. Catat setiap pencapaian kecil sebagai bukti nilai kerja semasa penilaian atau rundingan.',
  'Keseimbangan antara cita-cita dan tenaga diri membantu anda mengekalkan prestasi konsisten. Pertimbangkan untuk mewakilkan tugas rutin supaya masa dapat ditumpukan pada perkara bernilai tinggi.',
];

const YEARLY_RELATIONSHIPS = [
  'Komunikasi jujur dan mendengar dengan empati menjadi kunci hubungan yang lebih erat. Bagi yang masih bujang, aktiviti sosial atau komuniti minat membuka ruang perkenalan yang tulus.',
  'Hubungan sedia ada berkembang ke tahap lebih matang apabila kedua-dua pihak berani berbincang tentang perancangan masa depan. Elakkan memendam perasaan kecil terlalu lama.',
  'Tahun yang mesra untuk memperbaiki silaturahim keluarga dan mengukuhkan kepercayaan bersama pasangan. Hargai isyarat kecil seperti masa berkualiti dan sokongan emosi harian.',
  'Keperluan ruang peribadi dan kebersamaan perlu diseimbangkan. Luangkan masa untuk memahami bahasa kasih sayang pasangan agar tidak berlaku salah tafsir yang tidak perlu.',
  'Kejujuran tanpa nada menghukum membantu meredakan ketegangan lama. Bersedia untuk memaafkan dan memulakan lembaran baharu dengan sempadan emosi yang sihat.',
  'Pesona dan kehangatan semula jadi memudahkan anda menarik hubungan yang menyokong pertumbuhan diri. Pilih lingkungan yang menghormati nilai dan batas peribadi anda.',
];

const YEARLY_HEALTH = [
  'Utamakan tidur berkualiti dan rutin senaman ringan yang konsisten berbanding perubahan drastik. Jaga hidrasi dan kurangkan beban kafein apabila jadual mula padat.',
  'Tenaga mental mudah terjejas jika anda mengambil terlalu banyak tanggungjawab serentak. Amalkan rehat berkala, pernafasan dalam, dan aktiviti di luar rumah untuk menyegarkan minda.',
  'Perhatikan isyarat awal keletihan fizikal seperti ketegangan bahu atau gangguan tidur. Pemakanan seimbang dan waktu makan yang teratur memberi kesan besar kepada fokus harian.',
  'Tahun yang baik untuk membina tabiat sihat jangka panjang seperti berjalan pantas, regangan pagi, atau pemeriksaan kesihatan berkala bagi mengekalkan kecergasan optimum.',
  'Pengurusan stres secara sedar amat penting pada suku kedua dan akhir tahun. Luangkan masa untuk hobi yang menenangkan supaya emosi kekal stabil dan bertenaga.',
  'Daya tahan tubuh bertambah baik apabila anda mengekalkan keseimbangan antara aktiviti fizikal dan ketenangan batin. Kurangkan masa skrin sebelum tidur untuk rehat yang lebih lena.',
];

const YEARLY_ADVICE = [
  'Bergerak secara konsisten walau langkahnya kecil; setiap usaha berdisiplin tahun ini menjadi batu asas kejayaan beberapa tahun akan datang.',
  'Percaya pada persediaan anda sendiri tetapi tetap terbuka mendengar pandangan orang yang berhikmah sebelum membuat keputusan besar.',
  'Jaga batas tenaga dan jangan takut berkata tidak pada perkara yang tidak selaras dengan keutamaan hidup anda tahun ini.',
  'Raikan kemajuan diri sendiri dan elakkan membandingkan garis masa hidup anda dengan orang lain. Fokus pada pertumbuhan yang nyata dan tenang.',
  'Gunakan cabaran sebagai cermin untuk mengenali kekuatan terpendam. Ketabahan dan kelembutan hati akan membawa anda melepasi fasa peralihan dengan baik.',
  'Utamakan kejelasan niat, kejujuran dalam pertuturan, dan rasa syukur setiap hari untuk mengekalkan ketenangan serta keberkatan langkah.',
];

export function getYearlyForecast(zodiacId: string, year: number): YearlyForecastResult {
  const baseSeed = hashSeed(`yearly|${zodiacId}|${year}`);
  return {
    year,
    temaUtama: YEARLY_THEMES[baseSeed % YEARLY_THEMES.length],
    kerjayaKewangan: YEARLY_CAREER[(baseSeed + 3) % YEARLY_CAREER.length],
    hubunganJodoh: YEARLY_RELATIONSHIPS[(baseSeed + 5) % YEARLY_RELATIONSHIPS.length],
    kesihatanTenaga: YEARLY_HEALTH[(baseSeed + 7) % YEARLY_HEALTH.length],
    nasihatTahunan: YEARLY_ADVICE[(baseSeed + 11) % YEARLY_ADVICE.length],
  };
}
