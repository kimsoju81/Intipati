import type { ElemenKey } from '../data/metafizikData';
import { ASAS_DATA } from '../data/metafizikData';
import { calculatePyramid, reduceToSingleDigit } from './metafizik';
import { calculateJodoh, calculateJodohLengkap } from './primbon';
import { calculateMatrixDestiny, getArcanaInfo, reduceTo22 } from './matrixDestiny';

export interface ElemenSynergy {
  hubungan:
    | 'Menyokong'
    | 'Selaras'
    | 'Mengawal'
    | 'Melemahkan'
    | 'Seimbang Dengan Usaha'
    | 'Perlu Komunikasi';
  ringkasan: string;
}

// Kitaran lima elemen klasik (Menyokong: Kayu->Api->Tanah->Logam->Air->Kayu)
const ELEMENT_SUPPORT: Record<ElemenKey, ElemenKey> = {
  Kayu: 'Api',
  Api: 'Tanah',
  Tanah: 'Logam/Besi',
  'Logam/Besi': 'Air',
  Air: 'Kayu',
};

// Kitaran lima elemen mengawal (Mengawal: Kayu->Tanah->Air->Api->Logam->Kayu)
const ELEMENT_CONTROL: Record<ElemenKey, ElemenKey> = {
  Kayu: 'Tanah',
  Tanah: 'Air',
  Air: 'Api',
  Api: 'Logam/Besi',
  'Logam/Besi': 'Kayu',
};

export function evaluateElemenSynergy(e1: ElemenKey, e2: ElemenKey): ElemenSynergy {
  if (e1 === e2) {
    return {
      hubungan: 'Selaras',
      ringkasan: `Kedua-dua pasangan berkongsi elemen ${e1}. Mudah memahami rentak hidup masing-masing; raikan perbezaan kecil supaya tidak bosan atau terlalu bertegas.`,
    };
  }
  if (ELEMENT_SUPPORT[e1] === e2) {
    return {
      hubungan: 'Menyokong',
      ringkasan: `Elemen ${e1} menyuburkan elemen ${e2}. Anda cenderung menjadi sumber semangat, sokongan dan idea kepada pasangan.`,
    };
  }
  if (ELEMENT_SUPPORT[e2] === e1) {
    return {
      hubungan: 'Menyokong',
      ringkasan: `Elemen ${e2} menyokong elemen ${e1}. Pasangan banyak membantu menstabilkan langkah, emosi dan rancangan jangka panjang anda.`,
    };
  }
  if (ELEMENT_CONTROL[e1] === e2) {
    return {
      hubungan: 'Mengawal',
      ringkasan: `Elemen ${e1} cenderung mengawal elemen ${e2}. Kawal gaya komunikasi supaya tidak terasa mendominasi dan berikan ruang pasangan bersuara.`,
    };
  }
  if (ELEMENT_CONTROL[e2] === e1) {
    return {
      hubungan: 'Melemahkan',
      ringkasan: `Elemen ${e2} cenderung mengawal atau melemahkan elemen ${e1}. Amalkan batasan sihat, penghargaan terbuka dan rundingan setara.`,
    };
  }
  return {
    hubungan: 'Perlu Komunikasi',
    ringkasan: `Gabungan ${e1} dan ${e2} membawa perspektif berbeza yang saling melengkapi apabila kedua-dua pihak bersikap terbuka dan bertolak ansur.`,
  };
}

export function calculateCoupleAnalysis(
  male: { name: string; dob: string; day: number; month: number; year: number },
  female: { name: string; dob: string; day: number; month: number; year: number },
) {
  const primbon = calculateJodoh(male.dob, female.dob);
  const primbonLengkap = calculateJodohLengkap(male.dob, female.dob);
  const pyrMale = calculatePyramid(male.day, male.month, male.year);
  const pyrFemale = calculatePyramid(female.day, female.month, female.year);
  const matMale = calculateMatrixDestiny(male.day, male.month, male.year);
  const matFemale = calculateMatrixDestiny(female.day, female.month, female.year);

  const gabunganAsas = reduceToSingleDigit(pyrMale.O + pyrFemale.O);
  const gabunganAsasInfo = ASAS_DATA[gabunganAsas] ?? ASAS_DATA[1];
  const elemenSynergy = evaluateElemenSynergy(pyrMale.elemen, pyrFemale.elemen);

  // Semakan Metafizik Hutang (Asas 1, 4, 7)
  const HUTANG_NUMS = new Set([1, 4, 7]);
  const hutangPemilik: string[] = [];
  if (HUTANG_NUMS.has(pyrMale.O)) {
    hutangPemilik.push(`${male.name || 'Lelaki'} (Asas ${pyrMale.O})`);
  }
  if (HUTANG_NUMS.has(pyrFemale.O)) {
    hutangPemilik.push(`${female.name || 'Perempuan'} (Asas ${pyrFemale.O})`);
  }
  const hasHutangWarning = hutangPemilik.length > 0;
  const nasihatHutang = hasHutangWarning
    ? `Pengesanan Metafizik Hutang pada ${hutangPemilik.join(' & ')}. Asas 1, 4 dan 7 diingatkan supaya berhati-hati dengan komitmen hutang jangka panjang, pinjaman tidak berjadual atau menjadi penjamin. Utamakan tabungan kecemasan bersama, bajet bertulis dan semakan kewangan bulanan secara telus.`
    : `Kedua-dua pasangan tidak berada dalam kategori utama Asas Hutang (1, 4 atau 7). Walaupun demikian, teruskan disiplin menyimpan dan rekod perbelanjaan bersama supaya kestabilan kewangan terpelihara.`;

  const dinamikKewangan =
    gabunganAsas === 8 || gabunganAsas === 6 || gabunganAsas === 4
      ? `Gabungan Asas ${gabunganAsas} (${gabunganAsasInfo.lambang}) mempunyai potensi kuat dalam pengurusan aset dan kestabilan kewangan. Sesuai menetapkan matlamat simpanan bersama dan pelaburan jangka panjang.`
      : gabunganAsas === 5 || gabunganAsas === 3 || gabunganAsas === 1
        ? `Gabungan Asas ${gabunganAsas} cenderung rancak dalam mencari peluang pendapatan, namun berisiko berbelanja mengikut gerak hati. Tetapkan had perbelanjaan bulanan dan akaun simpanan berasingan.`
        : `Gabungan Asas ${gabunganAsas} mengutamakan ketenangan dan kualiti hidup. Elakkan memendam tekanan wang — bincangkan komitmen, bil dan impian secara terbuka setiap bulan.`;

  const dinamikKomunikasi =
    elemenSynergy.hubungan === 'Menyokong' || elemenSynergy.hubungan === 'Selaras'
      ? `Elemen ${pyrMale.elemen} dan ${pyrFemale.elemen} (${elemenSynergy.hubungan}) memudahkan kedua-dua pihak mendengar dan menyokong antara satu sama lain. Pola utama ${pyrMale.pola3Matches[0]?.ditemui[0] || '-'} & ${pyrFemale.pola3Matches[0]?.ditemui[0] || '-'} wajar digunakan untuk merancang masa depan bersama.`
      : `Elemen ${pyrMale.elemen} dan ${pyrFemale.elemen} (${elemenSynergy.hubungan}) menuntut kesabaran ketika berbincang isu penting. Gunakan pendekatan lembut, beri masa bertenang dan elakkan mengkritik di hadapan orang lain.`;

  // Titik pertemuan tenaga Matrix Destiny
  const titikPotret = reduceTo22(matMale.A + matFemale.A);
  const titikWatak = reduceTo22(matMale.E + matFemale.E);
  const titikHubungan = reduceTo22(matMale.O + matFemale.O);
  const titikMaterial = reduceTo22(matMale.P + matFemale.P);

  return {
    male,
    female,
    primbon,
    primbonLengkap,
    metafizik: {
      pyrMale,
      pyrFemale,
      gabunganAsas,
      gabunganAsasInfo,
      elemenSynergy,
      hasHutangWarning,
      hutangPemilik,
      nasihatHutang,
      dinamikKewangan,
      dinamikKomunikasi,
    },
    matrix: {
      matMale,
      matFemale,
      titikPotret,
      arcanaPotret: getArcanaInfo(titikPotret),
      titikWatak,
      arcanaWatak: getArcanaInfo(titikWatak),
      titikHubungan,
      arcanaHubungan: getArcanaInfo(titikHubungan),
      titikMaterial,
      arcanaMaterial: getArcanaInfo(titikMaterial),
      maleA: getArcanaInfo(matMale.A),
      femaleA: getArcanaInfo(matFemale.A),
      maleE: getArcanaInfo(matMale.E),
      femaleE: getArcanaInfo(matFemale.E),
      maleO: getArcanaInfo(matMale.O),
      femaleO: getArcanaInfo(matFemale.O),
      maleP: getArcanaInfo(matMale.P),
      femaleP: getArcanaInfo(matFemale.P),
    },
  };
}
