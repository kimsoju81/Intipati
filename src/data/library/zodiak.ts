import { ZODIAK_DATA, type ZodiacEntry } from '../../utils/zodiak';
import type { LibraryBook, LibraryChapter } from './types';

function formatZodiacEntry(entry: ZodiacEntry, showCuspMeta = false): string {
  const metaLines: string[] = [
    `**${entry.simbol} ${entry.nama}**`,
    `- **Elemen:** ${entry.elemen}`,
    `- **Julat Tarikh:** ${entry.julat_tarikh}`,
  ];
  if (entry.tahun_berkaitan) {
    metaLines.push(`- **Tahun Berkaitan:** ${entry.tahun_berkaitan}`);
  }
  if (showCuspMeta && entry.tanda_1 && entry.tanda_2) {
    metaLines.push(`- **Gabungan Hibrid:** ${entry.tanda_1} & ${entry.tanda_2}`);
  }

  const warnaTeks = entry.warna_sesuai
    .map((w) => `${w.nama} (${w.hex})`)
    .join(', ');

  return [
    metaLines.join('\n'),
    `**Personaliti Diri**\n- **Teras:** ${entry.personaliti_diri.teras}\n- **Kekuatan:** ${entry.personaliti_diri.kekuatan}\n- **Kelemahan:** ${entry.personaliti_diri.kelemahan}`,
    `**Ramalan Jodoh & Hubungan**\n- **Pasangan Serasi:** ${entry.ramalan_jodoh.pasangan_serasi}\n- **Gaya Percintaan:** ${entry.ramalan_jodoh.gaya_percintaan}\n- **Keserasian Intim:** ${entry.ramalan_jodoh.keserasian_intim}`,
    `**Kerjaya & Pendidikan**\n- **Bidang Kerjaya Sesuai:** ${entry.kerjaya.bidang_sesuai}\n- **Gaya Bekerja:** ${entry.kerjaya.gaya_bekerja}\n- **Gaya Belajar:** ${entry.pendidikan.gaya_belajar}\n- **Jurusan Sesuai:** ${entry.pendidikan.jurusan_sesuai}`,
    `**Sosial, Sahabat & Konflik**\n- **Sosial:** ${entry.sosial}\n- **Kawan Serasi:** ${entry.kawan}\n- **Perlu Waspada / Konflik:** ${entry.musuh}\n- **Warna Sesuai:** ${warnaTeks}`,
  ].join('\n\n');
}

const zodiakChapters: LibraryChapter[] = [
  {
    id: 'zd-1',
    number: 1,
    title: 'Pengenalan 3 Sistem Zodiak & Konsep Hibrid/Cusp (±3 Hari)',
    content: [
      'Buku panduan ini menyatukan tiga rujukan zodiak utama dalam Bahasa Melayu secara luar talian: **Zodiak Cina (12 Haiwan + 5 Elemen)**, **Zodiak Barat Biasa (12 Bintang)**, dan **Zodiak Barat Hibrid / Cusp (12 titik peralihan)**.',
      '**1. Zodiak Cina:** Ditentukan berdasarkan tahun kelahiran dan tarikh **Tahun Baru Cina (Lunar New Year)**, bukannya 1 Januari semata-mata. Mereka yang lahir pada Januari atau awal Februari mungkin tergolong dalam haiwan tahun sebelumnya mengikut kalendar lunar.',
      '**2. Zodiak Barat (Biasa):** Terbahagi kepada 12 segmen suria bermula dari **Aries** hingga **Pisces** mengikut kedudukan matahari pada tarikh kelahiran seseorang sepanjang tahun.',
      '**3. Zodiak Barat Hibrid / Cusp (±3 Hari):** Seseorang yang lahir dalam julat **±3 hari** sekitar tarikh sempadan peralihan antara dua zodiak Barat akan membawa gabungan sifat daripada kedua-dua tanda tersebut—contohnya **Gemini–Cancer Cusp** atau **Aries–Taurus Cusp**.',
      '**Cara Membaca Secara Sihat:** Gunakan panduan ini sebagai bahan refleksi kendiri, pemahaman komunikasi pasangan dan inspirasi kerjaya—sentiasa utamakan kematangan sikap serta usaha nyata dalam kehidupan harian.',
    ].join('\n\n'),
    keyTakeaways: [
      'Tiga sistem lengkap: 12 Zodiak Cina, 12 Zodiak Barat dan 12 Hibrid/Cusp.',
      'Zodiak Cina mengambil kira tarikh sebenar Tahun Baru Cina.',
      'Julat Hibrid/Cusp dikesan secara automatik ±3 hari dari tarikh sempadan.',
    ],
    status: 'lengkap',
  },
  {
    id: 'zd-2',
    number: 2,
    title: 'Perbandingan Elemen & Harmoni Hubungan',
    content: [
      '**Elemen dalam Zodiak Barat (4 Elemen Utama):**\n- **Api (Aries, Leo, Sagittarius):** Berani, bersemangat, pantas bertindak dan berkarisma.\n- **Tanah (Taurus, Virgo, Capricorn):** Praktikal, stabil, setia dan teliti dalam perancangan.\n- **Angin (Gemini, Libra, Aquarius):** Komunikatif, intelektual, sosial dan terbuka kepada idea baharu.\n- **Air (Cancer, Scorpio, Pisces):** Berempati, intuitif, peka emosi dan penyayang.',
      '**Elemen dalam Zodiak Cina (5 Elemen Asas):**\n- **Kayu:** Pertumbuhan, kreativiti dan sifat prihatin.\n- **Api:** Tenaga, keyakinan dan kepimpinan aktif.\n- **Tanah:** Kestabilan, kesabaran dan kebolehpercayaan.\n- **Logam:** Ketegasan, disiplin dan ketelitian.\n- **Air:** Kebijaksanaan, fleksibiliti dan daya penyesuaian tinggi.',
      '**Prinsip Harmoni & Keserasian:**\n- Elemen **seirama** (Api + Angin, Tanah + Air) sering memudahkan persefahaman spontan.\n- Elemen **berbeza** tetap boleh serasi apabila kedua-dua pihak bersedia belajar daripada kekuatan pasangan dan menjaga komunikasi yang jujur.',
    ].join('\n\n'),
    keyTakeaways: [
      'Zodiak Barat menggunakan 4 elemen (Api, Tanah, Angin, Air).',
      'Zodiak Cina melengkapkan kitaran melalui 5 elemen (Kayu, Api, Tanah, Logam, Air).',
      'Tiada gabungan yang mustahil apabila wujud komunikasi matang dan saling menghormati.',
    ],
    status: 'lengkap',
  },
  {
    id: 'zd-3',
    number: 3,
    title: 'Ensiklopedia Lengkap 12 Zodiak Cina',
    content: ZODIAK_DATA.zodiak_cina.map((entry) => formatZodiacEntry(entry)).join('\n\n'),
    keyTakeaways: [
      'Merangkumi kesemua 12 haiwan Zodiak Cina daripada Tikus hingga Khinzir.',
      'Setiap profil menyertakan personaliti, jodoh, kerjaya, pendidikan, sosial, kawan, konflik dan warna sesuai.',
    ],
    status: 'lengkap',
  },
  {
    id: 'zd-4',
    number: 4,
    title: 'Ensiklopedia Lengkap 12 Zodiak Barat Biasa',
    content: ZODIAK_DATA.zodiak_barat.map((entry) => formatZodiacEntry(entry)).join('\n\n'),
    keyTakeaways: [
      'Merangkumi kesemua 12 tanda Zodiak Barat daripada Aries hingga Pisces.',
      'Setiap entri lengkap dengan kod warna hex, cadangan kerjaya, jurusan dan keserasian pasangan.',
    ],
    status: 'lengkap',
  },
  {
    id: 'zd-5',
    number: 5,
    title: 'Ensiklopedia Lengkap 12 Zodiak Barat Hibrid (Cusp)',
    content: ZODIAK_DATA.zodiak_cusp
      .map((entry) => formatZodiacEntry(entry, true))
      .join('\n\n'),
    keyTakeaways: [
      'Merangkumi kesemua 12 titik peralihan ±3 hari antara dua zodiak Barat.',
      'Membantu memahami personaliti gabungan yang lebih dinamik dan pelbagai dimensi.',
    ],
    status: 'lengkap',
  },
];

export const ZODIAK_BOOK: LibraryBook = {
  id: 'zodiak',
  tajuk: 'Panduan Lengkap Zodiak',
  pengarang: 'Koleksi Rujukan Luar Talian Intipati',
  sumber: 'Data Zodiak Cina, Barat & 12 Hibrid/Cusp (Bahasa Melayu)',
  jumlahHalaman: 36,
  ringkasan:
    'Rujukan penuh 36 profil zodiak merangkumi 12 Zodiak Cina, 12 Zodiak Barat dan 12 Zodiak Barat Hibrid (Cusp ±3 hari) lengkap dengan jodoh, kerjaya, pendidikan, kawan dan warna sesuai.',
  aksen: 'rose',
  bab: zodiakChapters,
};
