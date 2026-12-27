import {
  ARCANA_BY_NUMBER,
  KARMIC_TAIL_PROGRAMS,
  MATRIX_DESTINY_DATA,
  type ArcanaEntry,
  type KarmicTailProgram,
} from '../data/matrixDestiny';

export function reduceTo22(n: number): number {
  let num = Math.abs(Math.floor(n));
  if (num === 0) return 22;
  while (num > 22) {
    let sum = 0;
    while (num > 0) {
      sum += num % 10;
      num = Math.floor(num / 10);
    }
    num = sum;
  }
  return num === 0 ? 22 : num;
}

export function sumDigits(n: number): number {
  return String(Math.abs(Math.floor(n)))
    .split('')
    .reduce((acc, ch) => acc + Number(ch), 0);
}

export interface AgeTick {
  age: number;
  label: string;
  value: number;
  isMajor: boolean; // 0, 10, 20, ...
  isMid5: boolean; // 5, 15, 25, ...
  segmentIndex: number; // 0..7
  fraction: number; // 0..1 along segment
}

export interface MatrixDestinyResult {
  formatted: string;
  // Titik utama rombus
  A: number; // Kiri / 0 thn - Potret
  B: number; // Atas / 20 thn - Inti Pati Tinggi
  C: number; // Kanan / 40 thn - Karma Material
  D: number; // Bawah / 60 thn - Ekor Karma
  E: number; // Tengah - Watak / Zon Selesa
  // Bucu segi empat generasi
  F: number; // Kiri Atas / 10 thn (Lelaki)
  G: number; // Kanan Atas / 30 thn (Perempuan)
  H: number; // Kanan Bawah / 50 thn (Lelaki)
  I: number; // Kiri Bawah / 70 thn (Perempuan)
  // Titik dalaman paksi rombus
  J: number;
  K: number;
  L: number;
  M: number;
  Q: number;
  R: number;
  S: number;
  T: number;
  // Nod hijau dalaman (seperti rajah rujukan)
  J_inner: number;
  K_inner: number;
  // Nod dalaman segi empat generasi & tengah
  E_anc: number;
  E_heart: number;
  F_in: number;
  F_mid: number;
  G_in: number;
  G_mid: number;
  H_in: number;
  H_mid: number;
  I_in: number;
  I_mid: number;
  // Garisan Kemakmuran (Hubungan ❤️ & Kewangan $)
  N: number;
  O: number;
  P: number;
  // Destinasi
  langit: number;
  bumi: number;
  destPertama: number;
  lelaki: number;
  perempuan: number;
  destKedua: number;
  destKeseluruhan: number;
  // Ekor Karma (D-M-T)
  karmicTailCode: string;
  karmicTailProgram: KarmicTailProgram | null;
  // Semua titik umur perimeter (0-80)
  perimeterTicks: AgeTick[];
  // Nod mengikut kunci
  nodesMap: Record<string, number>;
}

function fmtAge(n: number): string {
  return Number.isInteger(n) ? String(n) : String(n).replace('.', ',');
}

export function calculateMatrixDestiny(
  day: number,
  month: number,
  year: number,
): MatrixDestinyResult {
  const A = reduceTo22(day);
  const B = reduceTo22(month);
  const C = reduceTo22(sumDigits(year));
  const D = reduceTo22(A + B + C);
  const E = reduceTo22(A + B + C + D);

  // Ancestral Square
  const F = reduceTo22(A + B);
  const G = reduceTo22(B + C);
  const H = reduceTo22(C + D);
  const I = reduceTo22(D + A);

  // Inner rhombic axes
  const J = reduceTo22(A + E);
  const K = reduceTo22(B + E);
  const L = reduceTo22(C + E);
  const M = reduceTo22(D + E);

  const Q = reduceTo22(A + J);
  const R = reduceTo22(B + K);
  const S = reduceTo22(C + L);
  const T = reduceTo22(D + M);

  // Inner green nodes (mengikut rajah rujukan)
  const J_inner = reduceTo22(J + E);
  const K_inner = reduceTo22(K + E);

  // Inner ancestral square center & diagonal nodes
  const E_anc = reduceTo22(F + G + H + I);
  const E_heart = reduceTo22(E + E_anc);

  const F_in = reduceTo22(F + E_anc);
  const F_mid = reduceTo22(F + F_in);
  const G_in = reduceTo22(G + E_anc);
  const G_mid = reduceTo22(G + G_in);
  const H_in = reduceTo22(H + E_anc);
  const H_mid = reduceTo22(H + H_in);
  const I_in = reduceTo22(I + E_anc);
  const I_mid = reduceTo22(I + I_in);

  // Prosperity line (M to L)
  const N = reduceTo22(M + L);
  const O = reduceTo22(M + N); // ❤️ Hubungan
  const P = reduceTo22(L + N); // $ Kewangan

  // Destinations
  const langit = reduceTo22(B + D);
  const bumi = reduceTo22(A + C);
  const destPertama = reduceTo22(langit + bumi);

  const lelaki = reduceTo22(F + H);
  const perempuan = reduceTo22(G + I);
  const destKedua = reduceTo22(lelaki + perempuan);

  const destKeseluruhan = reduceTo22(destPertama + destKedua);

  // Karmic tail program lookup (D-M-T)
  const karmicTailCode = `${D}-${M}-${T}`;
  const karmicTailProgram = KARMIC_TAIL_PROGRAMS[karmicTailCode] ?? null;

  // Perimeter interpolation (0–80 tahun, sela 1.25 / 2.5 tahun)
  const vertices = [A, F, B, G, C, H, D, I, A];
  const perimeterTicks: AgeTick[] = [];

  for (let seg = 0; seg < 8; seg++) {
    const v1 = vertices[seg];
    const v2 = vertices[seg + 1];
    const a0 = seg * 10;

    const m = reduceTo22(v1 + v2);
    const q1 = reduceTo22(v1 + m);
    const q2 = reduceTo22(m + v2);
    const s1 = reduceTo22(v1 + q1);
    const s3 = reduceTo22(q1 + m);
    const s5 = reduceTo22(m + q2);
    const s7 = reduceTo22(q2 + v2);

    const subPoints: Array<{
      offset: number;
      label: string;
      value: number;
      isMid5: boolean;
    }> = [
      { offset: 1.25, label: `${a0 + 1}-${fmtAge(a0 + 2.5)}`, value: s1, isMid5: false },
      { offset: 2.5, label: `${fmtAge(a0 + 2.5)}-${fmtAge(a0 + 3.5)}`, value: q1, isMid5: false },
      { offset: 3.75, label: `${fmtAge(a0 + 3.5)}-${a0 + 4}`, value: s3, isMid5: false },
      { offset: 5.0, label: `${a0 + 5}`, value: m, isMid5: true },
      { offset: 6.25, label: `${a0 + 6}-${fmtAge(a0 + 7.5)}`, value: s5, isMid5: false },
      { offset: 7.5, label: `${fmtAge(a0 + 7.5)}-${fmtAge(a0 + 8.5)}`, value: q2, isMid5: false },
      { offset: 8.75, label: `${fmtAge(a0 + 8.5)}-${a0 + 9}`, value: s7, isMid5: false },
    ];

    for (const sp of subPoints) {
      perimeterTicks.push({
        age: a0 + sp.offset,
        label: sp.label,
        value: sp.value,
        isMajor: false,
        isMid5: sp.isMid5,
        segmentIndex: seg,
        fraction: sp.offset / 10,
      });
    }
  }

  const dd = String(day).padStart(2, '0');
  const mm = String(month).padStart(2, '0');
  const yyyy = String(year).padStart(4, '0');

  const nodesMap: Record<string, number> = {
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
    P,
    Q,
    R,
    S,
    T,
    J_inner,
    K_inner,
    E_anc,
    E_heart,
    F_in,
    F_mid,
    G_in,
    G_mid,
    H_in,
    H_mid,
    I_in,
    I_mid,
    F_H: lelaki,
    G_I: perempuan,
  };

  return {
    formatted: `${dd}/${mm}/${yyyy}`,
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
    Q,
    R,
    S,
    T,
    J_inner,
    K_inner,
    E_anc,
    E_heart,
    F_in,
    F_mid,
    G_in,
    G_mid,
    H_in,
    H_mid,
    I_in,
    I_mid,
    N,
    O,
    P,
    langit,
    bumi,
    destPertama,
    lelaki,
    perempuan,
    destKedua,
    destKeseluruhan,
    karmicTailCode,
    karmicTailProgram,
    perimeterTicks,
    nodesMap,
  };
}

export function getArcanaInfo(num: number): ArcanaEntry {
  const safe = reduceTo22(num);
  return ARCANA_BY_NUMBER[safe] ?? ARCANA_BY_NUMBER[1];
}

export type AgeTimelinePhase = 'silam' | 'semasa' | 'depan';

export interface AgeTimelineItem {
  id: string;
  age: number;
  endAge: number | null;
  label: string;
  title: string;
  value: number;
  isMajor: boolean;
  isMid5: boolean;
  segmentIndex: number;
  phase: AgeTimelinePhase;
  arcana: ArcanaEntry;
}

const MAJOR_VERTEX_TITLES: Array<{ age: number; title: string; key: 'A' | 'F' | 'B' | 'G' | 'C' | 'H' | 'D' | 'I' }> = [
  { age: 0, title: 'Potret Diri (A)', key: 'A' },
  { age: 10, title: 'Generasi Lelaki (F)', key: 'F' },
  { age: 20, title: 'Inti Pati Tinggi (B)', key: 'B' },
  { age: 30, title: 'Generasi Perempuan (G)', key: 'G' },
  { age: 40, title: 'Karma Material (C)', key: 'C' },
  { age: 50, title: 'Generasi Lelaki (H)', key: 'H' },
  { age: 60, title: 'Ekor Karma (D)', key: 'D' },
  { age: 70, title: 'Generasi Perempuan (I)', key: 'I' },
  { age: 80, title: 'Kembali ke Potret (A)', key: 'A' },
];

export function getCurrentAge(day: number, month: number, year: number, referenceDate?: Date): number {
  const now = referenceDate ?? new Date();
  let age = now.getFullYear() - year;
  const monthDiff = now.getMonth() + 1 - month;
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < day)) {
    age -= 1;
  }
  return Math.max(0, age);
}

function classifyAgePhase(age: number, endAge: number | null, currentAge: number): AgeTimelinePhase {
  if (endAge !== null) {
    if (currentAge >= age && currentAge < endAge) return 'semasa';
    if (endAge <= currentAge) return 'silam';
    return 'depan';
  }
  if (Math.abs(currentAge - age) < 0.01) return 'semasa';
  if (age < currentAge) return 'silam';
  return 'depan';
}

function parseAgeLabelEnd(label: string, startAge: number): number | null {
  const match = label.match(/[-–]\s*(\d+(?:\.\d+)?)/);
  if (match) return parseFloat(match[1]);
  if (Number.isInteger(startAge) && startAge % 5 === 0) return null;
  return startAge + 1.25;
}

function formatAgeNumber(n: number): string {
  return Number.isInteger(n) ? String(n) : String(n).replace('.', ',');
}

export function buildAgeTimeline(matrix: MatrixDestinyResult, currentAge: number): AgeTimelineItem[] {
  const items: AgeTimelineItem[] = [];

  for (const vertex of MAJOR_VERTEX_TITLES) {
    const val = matrix[vertex.key];
    items.push({
      id: `major-${vertex.age}`,
      age: vertex.age,
      endAge: null,
      label: `${vertex.age} tahun`,
      title: vertex.title,
      value: val,
      isMajor: true,
      isMid5: false,
      segmentIndex: Math.min(7, Math.floor(vertex.age / 10)),
      phase: 'depan',
      arcana: getArcanaInfo(val),
    });
  }

  for (const tick of matrix.perimeterTicks) {
    const endAge = parseAgeLabelEnd(tick.label, tick.age);
    const labelClean = endAge !== null
      ? `${formatAgeNumber(tick.age)}–${formatAgeNumber(endAge)} tahun`
      : `${formatAgeNumber(tick.age)} tahun`;
    const title = tick.isMid5
      ? `Titik Tengah Sela ${tick.segmentIndex * 10}–${(tick.segmentIndex + 1) * 10}`
      : `Perantara Sela ${tick.segmentIndex * 10}–${(tick.segmentIndex + 1) * 10}`;
    items.push({
      id: `tick-${tick.segmentIndex}-${tick.age}`,
      age: tick.age,
      endAge,
      label: labelClean,
      title,
      value: tick.value,
      isMajor: false,
      isMid5: tick.isMid5,
      segmentIndex: tick.segmentIndex,
      phase: 'depan',
      arcana: getArcanaInfo(tick.value),
    });
  }

  items.sort((a, b) => a.age - b.age || Number(b.isMajor) - Number(a.isMajor));

  // Kenal pasti fasa silam / semasa / depan dengan tepat supaya sentiasa ada satu sela semasa untuk umur 0-80
  const clampedAge = Math.min(80, Math.max(0, currentAge));
  let matchedCurrentIndex = -1;

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const nextAge = i < items.length - 1 ? items[i + 1].age : 81;
    if (clampedAge >= item.age && clampedAge < nextAge) {
      matchedCurrentIndex = i;
      break;
    }
  }

  return items.map((item, idx) => {
    let phase: AgeTimelinePhase;
    if (matchedCurrentIndex !== -1) {
      if (idx < matchedCurrentIndex) phase = 'silam';
      else if (idx === matchedCurrentIndex) phase = 'semasa';
      else phase = 'depan';
    } else {
      phase = classifyAgePhase(item.age, item.endAge, currentAge);
    }
    return { ...item, phase };
  });
}

export { MATRIX_DESTINY_DATA, ARCANA_BY_NUMBER };
