import primbonRaw from '../primbonAdammakna.json';
import type { LibraryBook, LibraryChapter } from './types';

interface PrimbonRawData {
  metadata: {
    sumber: string;
    bahasa_asal: string;
    bahasa_sasaran: string;
    penerbit_asal: string;
    nota: string;
  };
  neptu_hari: Record<string, number>;
  neptu_pasaran: Record<string, number>;
  jodoh_mod_8: Array<{
    baki: number;
    nama: string;
    maksud: string;
    huraian: string;
  }>;
  palintangan_12: Array<{
    neptu: number;
    lintang: string;
    lambang: string;
    huraian: string;
  }>;
  panduan_hari_baik: {
    pindah_rumah: string;
    berniaga: string;
    majlis_akad: string;
  };
  bab_kitab_melayu: Array<{
    id: string;
    tajuk: string;
    ringkasan: string;
    isi: string;
  }>;
}

const data = primbonRaw as PrimbonRawData;

const babKitabChapters: LibraryChapter[] = data.bab_kitab_melayu.map((item, idx) => ({
  id: `primbon-${item.id}`,
  number: idx + 5,
  title: item.tajuk,
  content: [
    `**Ringkasan:** ${item.ringkasan}`,
    item.isi,
    'Bab ini dipindahkan daripada terjemahan ringkas tempatan *Kitab Primbon Atassadhur Adammakna*. Teks penuh naskhah Jawa asal (196 halaman) memerlukan transkripsi dan semakan manual lanjutan pada fasa berikutnya.',
  ].join('\n\n'),
  keyTakeaways: [
    item.ringkasan,
    'Ditandakan perlu semakan manual berbanding naskhah asal 196 halaman.',
  ],
  status: 'perlu_semakan_manual',
}));

const chapters: LibraryChapter[] = [
  {
    id: 'primbon-pengenalan',
    number: 1,
    title: 'Pengenalan Kitab, Sumber & Nota Terjemahan',
    content: [
      `**Sumber:** ${data.metadata.sumber}\n**Bahasa Asal:** ${data.metadata.bahasa_asal}\n**Bahasa Sasaran:** ${data.metadata.bahasa_sasaran}\n**Penerbit Asal:** ${data.metadata.penerbit_asal}`,
      data.metadata.nota,
      'Buku luar talian ini menghimpunkan sistem **Neptu & Weton**, kiraan keserasian jodoh (**Mod 8**), **12 Palintangan**, panduan hari baik, serta 9 bab teras *Primbon Atassadhur Adammakna* dalam Bahasa Melayu yang mudah difahami.',
    ].join('\n\n'),
    keyTakeaways: [
      'Sambungan daripada siri klasik Betaljemur Adammakna dalam tradisi Jawa.',
      'Semua data dipindahkan dari pangkalan data tempatan; semakan manual naskhah penuh 196 hlm disarankan.',
    ],
    status: 'perlu_semakan_manual',
  },
  {
    id: 'primbon-neptu-weton',
    number: 2,
    title: 'Jadual Nilai Neptu Hari (7) & Neptu Pasaran (5)',
    content: [
      'Dalam tradisi Primbon Jawa, setiap tarikh lahir mempunyai **Weton**, iaitu gabungan **Hari Masehi (7 hari)** dan **Hari Pasaran Jawa (5 hari: Legi, Pahing, Pon, Wage, Kliwon)**. Nilai gabungan kedua-duanya dikenali sebagai **Neptu Weton** (berjulat dari 7 hingga 18).',
      '**Nilai Neptu Hari:**\n' +
        Object.entries(data.neptu_hari)
          .map(([hari, nilai]) => `- **${hari}:** ${nilai}`)
          .join('\n'),
      '**Nilai Neptu Pasaran:**\n' +
        Object.entries(data.neptu_pasaran)
          .map(([pasaran, nilai]) => `- **${pasaran}:** ${nilai}`)
          .join('\n'),
      '**Contoh Kiraan:** Jika seseorang lahir pada hari **Jumaat** (6) dan pasaran **Kliwon** (8), maka jumlah Neptu Wetonnya ialah **6 + 8 = 14**. Neptu paling kecil ialah Selasa Wage (3 + 4 = 7) dan paling besar ialah Sabtu Pahing (9 + 9 = 18).',
    ].join('\n\n'),
    keyTakeaways: [
      'Neptu Weton = Neptu Hari + Neptu Pasaran (julat 7 hingga 18).',
      'Asas bagi pengiraan Palintangan, Jodoh Mod 8, dan pemilihan hari baik.',
    ],
    status: 'perlu_semakan_manual',
  },
  {
    id: 'primbon-jodoh-mod8',
    number: 3,
    title: 'Kiraan Keserasian Jodoh Pasangan (Neptu Pasangan Mod 8)',
    content: [
      'Untuk menyemak keserasian pasangan menurut kaedah **Petha / Mod 8**, jumlahkan Neptu Weton pasangan lelaki dengan Neptu Weton pasangan perempuan, kemudian bahagikan dengan **8** dan lihat bakinya (**0 hingga 7**):',
      ...data.jodoh_mod_8.map(
        (j) =>
          `**Baki ${j.baki} — ${j.nama} (${j.maksud})**\n${j.huraian}`
      ),
    ].join('\n\n'),
    keyTakeaways: [
      'Formula: (Neptu Lelaki + Neptu Perempuan) mod 8.',
      'Baki 0 (Pesthi) dan Baki 5 (Jodoh) sering dianggap paling tenteram dalam tradisi Jawa.',
    ],
    status: 'perlu_semakan_manual',
  },
  {
    id: 'primbon-palintangan',
    number: 4,
    title: '12 Palintangan Mengikut Jumlah Neptu (7 hingga 18)',
    content: [
      'Palintangan menggambarkan watak dan kiasan alam bagi setiap nilai Neptu Weton dari **7** hingga **18**. Gunakan jadual rujukan berikut selepas mengira jumlah Neptu Hari dan Pasaran anda:',
      ...data.palintangan_12.map(
        (p) =>
          `**Neptu ${p.neptu} — ${p.lintang} (${p.lambang})**\n${p.huraian}`
      ),
    ].join('\n\n'),
    keyTakeaways: [
      'Terdapat 12 profil Palintangan selari dengan julat Neptu 7 hingga 18.',
      'Kiasan bintang dan alam digunakan untuk mengenali kecenderungan sifat serta nasihat diri.',
    ],
    status: 'perlu_semakan_manual',
  },
  ...babKitabChapters,
  {
    id: 'primbon-hari-baik',
    number: data.bab_kitab_melayu.length + 5,
    title: 'Panduan Hari Baik: Pindah Rumah, Berniaga & Majlis Akad',
    content: [
      'Berikut ialah panduan ringkas pemilihan hari dan gabungan Neptu dalam tradisi Primbon untuk tiga urusan utama kehidupan:',
      `**1. Pindah Rumah**\n${data.panduan_hari_baik.pindah_rumah}`,
      `**2. Memulakan Perniagaan**\n${data.panduan_hari_baik.berniaga}`,
      `**3. Majlis Akad / Perkahwinan**\n${data.panduan_hari_baik.majlis_akad}`,
    ].join('\n\n'),
    keyTakeaways: [
      'Panduan hari baik diamalkan secara berhemah sebagai usaha memilih waktu yang tenang dan tersusun.',
      'Teks penuh bab adat & perhitungan lanjutan dalam PDF asal (196 hlm) memerlukan semakan manual seterusnya.',
    ],
    status: 'perlu_semakan_manual',
  },
];

export const PRIMBON_BOOK: LibraryBook = {
  id: 'primbon',
  tajuk: 'Kitab Primbon Atassadhur Adammakna',
  pengarang: 'Tradisi Betaljemur (Sambetanipun)',
  sumber: data.metadata.sumber,
  jumlahHalaman: 196,
  ringkasan:
    'Rujukan warisan Jawa dalam Bahasa Melayu merangkumi jadual Neptu Hari & Pasaran, Weton, Jodoh Mod 8, 12 Palintangan, panduan hari baik dan 9 bab kitab.',
  aksen: 'sage',
  bab: chapters,
};
