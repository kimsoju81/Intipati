import {
  ASAS_DATA,
  BAYANG_DATA,
  ELEMEN_BY_NUMBER,
  KEKUATAN_KEWANGAN_DATA,
  KITARAN_TAHUNAN_DATA,
  PLAT_DIELAKKAN,
  PLAT_HUJUNG_TUNGGAL_DIELAKKAN,
  POLA_2_DATA,
  POLA_3_DATA,
  RUMAH_DATA,
  STATUS_WANG_R,
  TAMPAL_KERETA_KE_8,
  TAMPAL_RUMAH_KE_7,
  TELEFON_HUJUNG_BAIK,
  TENAGA_TERPENDAM_DATA,
  type ElemenKey,
  type KekuatanKewanganEntry,
  type Pola3Entry,
} from '../data/metafizikData';

export function reduceToSingleDigit(n: number): number {
  let num = Math.abs(Math.floor(n));
  if (num === 0) return 0;
  while (num > 9) {
    let sum = 0;
    while (num > 0) {
      sum += num % 10;
      num = Math.floor(num / 10);
    }
    num = sum;
  }
  return num;
}

export interface BirthDateParts {
  day: number;
  month: number;
  year: number;
  iso: string; // YYYY-MM-DD
  formatted: string; // DD/MM/YYYY
  digits: [number, number, number, number, number, number, number, number];
}

export function parseBirthDate(isoDate: string): BirthDateParts | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }
  const dt = new Date(Date.UTC(year, month - 1, day));
  if (
    dt.getUTCFullYear() !== year ||
    dt.getUTCMonth() !== month - 1 ||
    dt.getUTCDate() !== day
  ) {
    return null;
  }
  const dd = String(day).padStart(2, '0');
  const mm = String(month).padStart(2, '0');
  const yyyy = String(year).padStart(4, '0');
  const full = `${dd}${mm}${yyyy}`;
  const digits = full.split('').map(Number) as [
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
  ];
  return {
    day,
    month,
    year,
    iso: `${yyyy}-${mm}-${dd}`,
    formatted: `${dd}/${mm}/${yyyy}`,
    digits,
  };
}

export interface PyramidResult {
  A: number;
  B: number;
  C: number;
  D: number;
  E: number;
  F: number;
  G: number;
  H: number;
  I: number;
  J: number;
  K: number;
  L: number;
  M: number;
  N: number;
  O: number; // Nombor Asas / Akar
  U: number;
  V: number;
  S: number; // Sayap Kiri
  W: number;
  X: number;
  T: number; // Sayap Kanan
  P: number;
  Q: number;
  R: number; // Puncak Bawah (3, 6, 9)
  formatted: string;
  elemen: ElemenKey;
  isCermin: boolean;
  hasHutangWarning: boolean;
  popularDigits: Array<{ angka: string; bilangan: number }>;
  popularPairs: Array<{ pasangan: string; bilangan: number }>;
  tenagaTerpendam: number[];
  pola3Matches: Array<Pola3Entry & { ditemui: string[] }>;
  pola2Matches: Array<{ kod: string; huraian: string; lokasi: string }>;
  kekuatanKewangan: Array<KekuatanKewanganEntry & { ditemui: string[] }>;
}

function getAllPyramidTriples(p: {
  I: number;
  J: number;
  K: number;
  L: number;
  M: number;
  N: number;
  O: number;
  U: number;
  V: number;
  S: number;
  W: number;
  X: number;
  T: number;
  P: number;
  Q: number;
  R: number;
}): string[] {
  return [
    `${p.I}${p.J}${p.M}`,
    `${p.K}${p.L}${p.N}`,
    `${p.M}${p.N}${p.O}`,
    `${p.I}${p.M}${p.O}`,
    `${p.J}${p.M}${p.O}`,
    `${p.K}${p.N}${p.O}`,
    `${p.L}${p.N}${p.O}`,
    `${p.M}${p.O}${p.Q}`,
    `${p.N}${p.O}${p.P}`,
    `${p.P}${p.Q}${p.R}`,
    `${p.U}${p.V}${p.S}`,
    `${p.W}${p.X}${p.T}`,
    `${p.I}${p.J}${p.K}`,
    `${p.J}${p.K}${p.L}`,
    `${p.I}${p.M}${p.U}`,
    `${p.J}${p.M}${p.V}`,
    `${p.K}${p.N}${p.W}`,
    `${p.L}${p.N}${p.X}`,
    `${p.U}${p.V}${p.W}`,
    `${p.V}${p.W}${p.X}`,
    `${p.S}${p.U}${p.V}`,
    `${p.T}${p.W}${p.X}`,
    `${p.O}${p.Q}${p.P}`,
  ];
}

function getWingTriples(p: {
  U: number;
  V: number;
  S: number;
  W: number;
  X: number;
  T: number;
  P: number;
  Q: number;
  R: number;
  M: number;
  N: number;
  O: number;
}): string[] {
  return [
    `${p.U}${p.V}${p.S}`,
    `${p.S}${p.U}${p.V}`,
    `${p.W}${p.X}${p.T}`,
    `${p.T}${p.W}${p.X}`,
    `${p.P}${p.Q}${p.R}`,
    `${p.Q}${p.P}${p.R}`,
    `${p.M}${p.O}${p.Q}`,
    `${p.N}${p.O}${p.P}`,
    `${p.U}${p.M}${p.O}`,
    `${p.W}${p.N}${p.O}`,
  ];
}

export function calculatePyramid(
  day: number,
  month: number,
  year: number,
): PyramidResult {
  const dd = String(day).padStart(2, '0');
  const mm = String(month).padStart(2, '0');
  const yyyy = String(year).padStart(4, '0');
  const [A, B, C, D, E, F, G, H] = `${dd}${mm}${yyyy}`.split('').map(Number);

  const I = reduceToSingleDigit(A + B);
  const J = reduceToSingleDigit(C + D);
  const K = reduceToSingleDigit(E + F);
  const L = reduceToSingleDigit(G + H);

  const M = reduceToSingleDigit(I + J);
  const N = reduceToSingleDigit(K + L);
  const O = reduceToSingleDigit(M + N);

  const U = reduceToSingleDigit(I + M);
  const V = reduceToSingleDigit(J + M);
  const S = reduceToSingleDigit(U + V);

  const W = reduceToSingleDigit(K + N);
  const X = reduceToSingleDigit(L + N);
  const T = reduceToSingleDigit(W + X);

  const P = reduceToSingleDigit(N + O);
  const Q = reduceToSingleDigit(M + O);
  const R = reduceToSingleDigit(P + Q);

  const innerDigits = [I, J, K, L, M, N, O, U, V, S, W, X, T, P, Q, R];
  const mainPyramidDigits = [I, J, K, L, M, N, O];

  // Imbas angka popular (kekerapan > 3 dalam piramid)
  const digitCounts: Record<number, number> = {};
  for (const d of innerDigits) {
    if (d >= 1 && d <= 9) {
      digitCounts[d] = (digitCounts[d] ?? 0) + 1;
    }
  }
  const popularDigits = Object.entries(digitCounts)
    .filter(([, count]) => count > 3)
    .sort((a, b) => b[1] - a[1])
    .map(([angka, bilangan]) => ({ angka, bilangan }));

  // Imbas pasangan 2 angka bersebelahan
  const adjacentPairs: Array<{ kod: string; lokasi: string }> = [
    { kod: `${I}-${J}`, lokasi: 'Baris 1 (I-J)' },
    { kod: `${J}-${K}`, lokasi: 'Baris 1 (J-K)' },
    { kod: `${K}-${L}`, lokasi: 'Baris 1 (K-L)' },
    { kod: `${M}-${N}`, lokasi: 'Baris 2 (M-N)' },
    { kod: `${M}-${O}`, lokasi: 'Laluan Asas (M-O)' },
    { kod: `${N}-${O}`, lokasi: 'Laluan Asas (N-O)' },
    { kod: `${U}-${V}`, lokasi: 'Sayap Kiri (U-V)' },
    { kod: `${W}-${X}`, lokasi: 'Sayap Kanan (W-X)' },
    { kod: `${P}-${Q}`, lokasi: 'Puncak Bawah (P-Q)' },
    { kod: `${O}-${Q}`, lokasi: 'Kewangan Kiri (O-Q)' },
    { kod: `${O}-${P}`, lokasi: 'Kewangan Kanan (O-P)' },
  ];

  const pairCounts: Record<string, number> = {};
  for (const pair of adjacentPairs) {
    pairCounts[pair.kod] = (pairCounts[pair.kod] ?? 0) + 1;
  }
  const popularPairs = Object.entries(pairCounts)
    .filter(([, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1])
    .map(([pasangan, bilangan]) => ({ pasangan, bilangan }));

  // Tenaga Terpendam (digit 1-9 tiada dalam piramid utama I..O)
  const mainSet = new Set(mainPyramidDigits);
  const tenagaTerpendam: number[] = [];
  for (let d = 1; d <= 9; d++) {
    if (!mainSet.has(d)) tenagaTerpendam.push(d);
  }

  // Imbas Pola 3 Angka
  const triples = getAllPyramidTriples({ I, J, K, L, M, N, O, U, V, S, W, X, T, P, Q, R });
  const tripleSet = new Set(triples);
  const pola3Matches = POLA_3_DATA.map((entry) => {
    const ditemui = entry.kod.filter((k) => tripleSet.has(k));
    return { ...entry, ditemui };
  }).filter((entry) => entry.ditemui.length > 0);

  // Pola 2 Angka unik yang muncul dalam struktur utama
  const seenPairs = new Set<string>();
  const pola2Matches: Array<{ kod: string; huraian: string; lokasi: string }> = [];
  for (const p of adjacentPairs) {
    if (!seenPairs.has(p.kod) && POLA_2_DATA[p.kod]) {
      seenPairs.add(p.kod);
      pola2Matches.push({
        kod: p.kod,
        huraian: POLA_2_DATA[p.kod],
        lokasi: p.lokasi,
      });
    }
  }

  // Kekuatan Kewangan pada sayap & puncak bawah
  const wingTriples = new Set(
    getWingTriples({ U, V, S, W, X, T, P, Q, R, M, N, O }),
  );
  const allTriplesWithWings = new Set([...triples, ...wingTriples]);
  const kekuatanKewangan = KEKUATAN_KEWANGAN_DATA.map((entry) => {
    const ditemui = entry.kod.filter((k) => allTriplesWithWings.has(k));
    return { ...entry, ditemui };
  }).filter((entry) => entry.ditemui.length > 0);

  return {
    A,
    B,
    C,
    D,
    E,
    F,
    G,
    H,
    I,
    J,
    K,
    L,
    M,
    N,
    O,
    U,
    V,
    S,
    W,
    X,
    T,
    P,
    Q,
    R,
    formatted: `${dd}/${mm}/${yyyy}`,
    elemen: ELEMEN_BY_NUMBER[O] ?? 'Tanah',
    isCermin: S === T,
    hasHutangWarning: O === 1 || O === 4 || O === 7,
    popularDigits,
    popularPairs,
    tenagaTerpendam,
    pola3Matches,
    pola2Matches,
    kekuatanKewangan,
  };
}

export function getKitaranTahunan(day: number, month: number, targetYear: number) {
  const pyramid = calculatePyramid(day, month, targetYear);
  const asas = pyramid.O;
  const rVal = (pyramid.R === 3 || pyramid.R === 6 || pyramid.R === 9 ? pyramid.R : 6) as
    | 3
    | 6
    | 9;
  return {
    tahun: targetYear,
    nomborKitaran: asas,
    info: KITARAN_TAHUNAN_DATA[asas] ?? KITARAN_TAHUNAN_DATA[1],
    statusWangR: STATUS_WANG_R[rVal],
    pyramid,
  };
}

export function getAsasSummary(asas: number) {
  return {
    profile: ASAS_DATA[asas] ?? ASAS_DATA[1],
    bayang: BAYANG_DATA[asas] ?? BAYANG_DATA[1],
    terpendam: TENAGA_TERPENDAM_DATA[asas] ?? TENAGA_TERPENDAM_DATA[1],
  };
}

export function analyzeRumah(input: string) {
  const digits = input.replace(/\D/g, '');
  if (!digits) return null;
  const sum = digits.split('').reduce((acc, ch) => acc + Number(ch), 0);
  const asas = reduceToSingleDigit(sum);
  const entry = RUMAH_DATA[asas] ?? RUMAH_DATA[1];
  const isIdeal = asas === 7;
  const needsTampal = asas === 5;
  return {
    input,
    digits,
    sum,
    asas,
    entry,
    isIdeal,
    needsTampal,
    tampalan: TAMPAL_RUMAH_KE_7[asas] ?? '0',
    elemen: ELEMEN_BY_NUMBER[asas] ?? 'Tanah',
  };
}

// Jadual nilai huruf A-Z untuk pengiraan nombor plat kenderaan (A=1..I=9, J=1..R=9, S=1..Z=8)
export function letterToMetafizikValue(char: string): number {
  const code = char.toUpperCase().charCodeAt(0);
  if (code < 65 || code > 90) return 0;
  return ((code - 65) % 9) + 1;
}

export function analyzeKereta(input: string) {
  const cleaned = input.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (!cleaned) return null;
  const breakdown: Array<{ char: string; value: number }> = [];
  let sum = 0;
  for (const ch of cleaned) {
    const val = /\d/.test(ch) ? Number(ch) : letterToMetafizikValue(ch);
    breakdown.push({ char: ch, value: val });
    sum += val;
  }
  const asas = reduceToSingleDigit(sum);
  const numOnly = cleaned.replace(/\D/g, '');
  const dielakkanMatches = PLAT_DIELAKKAN.filter((pat) => numOnly.endsWith(pat));
  const lastDigit = numOnly.slice(-1);
  const hujungTunggalDielakkan =
    Boolean(lastDigit) && PLAT_HUJUNG_TUNGGAL_DIELAKKAN.includes(lastDigit);

  return {
    input: input.toUpperCase(),
    cleaned,
    breakdown,
    sum,
    asas,
    profile: ASAS_DATA[asas] ?? ASAS_DATA[1],
    tampalanKe8: TAMPAL_KERETA_KE_8[asas] ?? '0',
    dielakkanMatches,
    hujungTunggalDielakkan,
    lastDigit,
  };
}

export function analyzeTelefon(input: string) {
  const digits = input.replace(/\D/g, '');
  if (!digits) return null;
  const last4 = digits.slice(-4);
  const last2 = digits.slice(-2);
  const totalSum = digits.split('').reduce((acc, ch) => acc + Number(ch), 0);
  const asas = reduceToSingleDigit(totalSum);
  const isBaik = TELEFON_HUJUNG_BAIK.some((pat) => digits.endsWith(pat));
  const last4Asas = reduceToSingleDigit(
    last4.split('').reduce((acc, ch) => acc + Number(ch), 0),
  );
  const polaHujungPairs: Array<{ kod: string; huraian: string }> = [];
  for (let i = 0; i < last4.length - 1; i++) {
    const d1 = Number(last4[i]);
    const d2 = Number(last4[i + 1]);
    if (d1 >= 1 && d1 <= 9 && d2 >= 1 && d2 <= 9) {
      const kod = `${d1}-${d2}`;
      if (POLA_2_DATA[kod]) {
        polaHujungPairs.push({ kod, huraian: POLA_2_DATA[kod] });
      }
    }
  }
  const hasRichEnding =
    /[69]{2,}/.test(last4) || last2 === '69' || last2 === '96' || last2 === '66';

  return {
    input,
    digits,
    last4,
    totalSum,
    asas,
    last4Asas,
    isBaik,
    hasRichEnding,
    polaHujungPairs,
    elemen: ELEMEN_BY_NUMBER[asas] ?? 'Tanah',
    asasProfile: ASAS_DATA[asas] ?? ASAS_DATA[1],
  };
}

export function getStatusWang(rValue: number) {
  const key = (rValue === 3 || rValue === 6 || rValue === 9 ? rValue : 6) as 3 | 6 | 9;
  return STATUS_WANG_R[key];
}
