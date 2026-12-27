import {
  KARMIC_TAIL_PROGRAMS,
  MATRIX_DESTINY_DATA,
} from '../matrixDestiny';
import type { LibraryBook, LibraryChapter } from './types';

const arcana1to11 = MATRIX_DESTINY_DATA.arcana_22.filter((a) => a.nombor <= 11);
const arcana12to22 = MATRIX_DESTINY_DATA.arcana_22.filter((a) => a.nombor >= 12);
const karmicList = Object.values(KARMIC_TAIL_PROGRAMS);

const zonContent = [
  '**Pengenalan & Asas Pengiraan (Had Maksimum 22):**',
  'Kaedah *Matrix Destiny* (The Destiny Code Matrix oleh A.J. Gollov) berasaskan 22 tenaga utama (*Arcana* 1–22). Jika mana-mana jumlah digit **melebihi 22**, tambahkan digit-digitnya sehingga berada dalam julat **1 hingga 22** (contoh: `23 -> 2+3 = 5`, `31 -> 3+1 = 4`).',
  '**Zon Utama dalam Rajah Oktagram:**',
  ...Object.entries(MATRIX_DESTINY_DATA.zon_matriks).map(
    ([kod, zon]) =>
      `- **${zon.nama} (${kod})**\n  ${zon.penerangan}`
  ),
  '**Tiga Peringkat Destinasi Jiwa:**',
  `- **Destinasi Pertama (Peribadi, 20–40 thn):** ${MATRIX_DESTINY_DATA.destinasi_penerangan.pertama}`,
  `- **Destinasi Kedua (Sosial, 40–60 thn):** ${MATRIX_DESTINY_DATA.destinasi_penerangan.kedua}`,
  `- **Destinasi Keseluruhan (Rohani, 60+ thn):** ${MATRIX_DESTINY_DATA.destinasi_penerangan.keseluruhan}`,
].join('\n\n');

const formatArcana = (a: (typeof MATRIX_DESTINY_DATA.arcana_22)[number]) => {
  return [
    `**Arcana ${a.nombor}: ${a.nama_melayu} (${a.nama_asal})** *(${a.kata_kunci})*`,
    `- **Tenaga Positif:** ${a.tenaga_positif}`,
    `- **Tenaga Negatif (Bayang):** ${a.tenaga_negatif}`,
    `- **Kewangan & Kerjaya:** ${a.kewangan_dan_kerjaya}`,
    `- **Perhubungan:** ${a.hubungan}`,
    `- **Tugasan Karmik & Keseimbangan:** ${a.tugasan_karmik}`,
  ].join('\n');
};

const chapters: LibraryChapter[] = [
  {
    id: 'matrix-zon-pengiraan',
    number: 1,
    title: 'Pengenalan, Formula Reduce-to-22 & Zon Oktagram',
    content: zonContent,
    keyTakeaways: [
      'Gunakan reduceTo22(n) bagi setiap titik utama rombus, segi empat leluhur, dan saluran hati/wang.',
      'Setiap tenaga mempunyai sisi positif (+) dan bayang negatif (-) yang boleh diseimbangkan.',
      'Rujukan penuh buku asal A.J. Gollov (370 halaman) masih memerlukan semakan dan terjemahan lanjutan.',
    ],
    status: 'perlu_semakan_manual',
  },
  {
    id: 'matrix-arcana-1-11',
    number: 2,
    title: 'Kamus 22 Tenaga Utama: Arcana 1 hingga 11',
    content: [
      'Berikut ialah terjemahan berstruktur bagi tenaga **Arcana 1 hingga 11** daripada pangkalan data tempatan *The Destiny Code Matrix*:',
      ...arcana1to11.map(formatArcana),
    ].join('\n\n'),
    keyTakeaways: [
      'Arcana 1–11 mewakili fasa permulaan, kemahuan, struktur, pilihan, pergerakan, dan kekuatan dalaman.',
      'Teks penuh setiap bab PDF (370 hlm) perlu disemak secara manual pada fasa kemas kini seterusnya.',
    ],
    status: 'perlu_semakan_manual',
  },
  {
    id: 'matrix-arcana-12-22',
    number: 3,
    title: 'Kamus 22 Tenaga Utama: Arcana 12 hingga 22',
    content: [
      'Berikut ialah terjemahan berstruktur bagi tenaga **Arcana 12 hingga 22** daripada pangkalan data tempatan *The Destiny Code Matrix*:',
      ...arcana12to22.map(formatArcana),
    ].join('\n\n'),
    keyTakeaways: [
      'Arcana 12–22 menyentuh transformasi mendalam, kebebasan jiwa, inspirasi, dan kematangan kitaran hidup.',
      'Arcana 22 mewakili kebebasan rohani dan permulaan baharu pada tahap kesedaran lebih tinggi.',
    ],
    status: 'perlu_semakan_manual',
  },
  {
    id: 'matrix-karmic-tail',
    number: 4,
    title: `Koleksi Lengkap ${karmicList.length} Program Ekor Karma (Bab IV, ms. 353–363)`,
    content: [
      'Tiga nombor di penjuru bawah rajah oktagram (`D1 – D2 – D`) membentuk **Ekor Karma** (*Karmic Tail*). Ia melambangkan pola pengalaman lalu dan pelajaran jiwa yang paling penting untuk diatasi dalam kehidupan sekarang.',
      ...karmicList.map(
        (k) =>
          `**${k.kod} — ${k.nama}**\n- **Huraian & Pelajaran Jiwa:** ${k.penerangan}`
      ),
    ].join('\n\n'),
    keyTakeaways: [
      `Kesemua ${karmicList.length} program Ekor Karma (Bab IV, ms. 353–363) telah diterjemahkan ke Bahasa Melayu.`,
      'Bahagian analisis mendalam hubungan, saluran wang, kesihatan cakra, dan tahun peribadi (370 hlm) menunggu semakan manual penuh.',
    ],
    status: 'perlu_semakan_manual',
  },
];

export const MATRIX_DESTINY_BOOK: LibraryBook = {
  id: 'matrix',
  tajuk: 'The Destiny Code Matrix',
  pengarang: 'A.J. Gollov',
  sumber: MATRIX_DESTINY_DATA.metadata.sumber,
  jumlahHalaman: 370,
  ringkasan:
    'Terjemahan Bahasa Melayu berstruktur bagi 22 tenaga utama (Arcana 1–22), zon rajah oktagram, tiga destinasi jiwa, serta 26 program Ekor Karma (Bab IV).',
  aksen: 'peach',
  bab: chapters,
};
