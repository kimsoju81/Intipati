import {
  ASAS_DATA,
  BAYANG_DATA,
  DOMPET_TIPS,
  ELEMEN_BY_NUMBER,
  KEKUATAN_KEWANGAN_DATA,
  KERJAYA_BY_ELEMEN,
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
  WARNA_AURA_BY_ELEMEN,
  WARNA_HARIAN,
  type AsasProfile,
  type ElemenKey,
} from '../metafizikData';
import type { LibraryBook, LibraryChapter } from './types';

const NOMBOR_LIST = [1, 2, 3, 4, 5, 6, 7, 8, 9];

function formatAsasFullChapter(): string {
  return NOMBOR_LIST.map((num) => {
    const p: AsasProfile = ASAS_DATA[num];
    return [
      `**Nombor Asas ${p.nombor} — ${p.lambang} (Elemen ${p.elemen})**`,
      `Rahsia & Isyarat Al-Quran: ${p.rahsiaQuran}`,
      `Kata Kunci Utama: ${p.kataKunci}`,
      `Ringkasan Sifat: ${p.ringkasan}`,
      `Kelebihan (Pro): ${p.pro}`,
      `Kelemahan (Kontra): ${p.kontra}`,
      `Huraian Perwatakan: ${p.huraian}`,
      `Contoh Tokoh / Selebriti: ${p.selebriti}`,
    ].join('\n');
  }).join('\n\n');
}

function formatPola3Chapter(): string {
  const intro = [
    'Dalam kaedah Metafizik Sains Pernomboran, **Nombor Kombinasi atau Pola 3 Angka** dibaca daripada tiga digit bersebelahan di dalam rajah piramid tarikh lahir—sama ada secara mendatar, menegak, pepenjuru kiri, atau pepenjuru kanan.',
    '**Contoh Kiraan Pola 3 Angka (02/03/1970):** Apabila rajah piramid dibina daripada tarikh lahir 02/03/1970, gabungan tiga angka bersebelahan membentuk kod seperti **189** yang menggambarkan dinamika pergerakan, pengaruh dan potensi diri.',
  ].join('\n\n');

  const groups = new Map<string, typeof POLA_3_DATA>();
  POLA_3_DATA.forEach((item) => {
    const existing = groups.get(item.kumpulan) ?? [];
    existing.push(item);
    groups.set(item.kumpulan, existing);
  });

  const sections = Array.from(groups.entries()).map(([kumpulan, items]) => {
    const header = `**Kumpulan Pola: ${kumpulan}**`;
    const body = items.map((entry) => {
      const labelKategori =
        entry.kategori === 'positif'
          ? 'Positif / Sokongan'
          : entry.kategori === 'waspada'
            ? 'Waspada / Ujian'
            : 'Campuran / Seimbang';
      const kodTeks = entry.kod.join(', ');
      const huraianList = entry.huraian.map((h) => `- ${h}`).join('\n');
      return `**${entry.tajuk}** (${kodTeks}) — [${labelKategori}]\n${huraianList}`;
    });
    return [header, ...body].join('\n\n');
  });

  return [intro, ...sections].join('\n\n');
}

function formatPola2Chapter(): string {
  const intro = [
    '**Rajah Petak Pola 2 Rangkai** digunakan untuk membaca pasangan dua angka bersebelahan (81 kombinasi daripada `1-1` hingga `9-9`). Kaedah ini boleh diaplikasikan kepada **tarikh lahir** mahupun **nombor telefon bimbit**.',
    '**Contoh 1 — Tarikh Lahir 06.02.1973:** Pecahkan setiap angka piramid yang bersebelahan kepada pasangan dua angka berturut-turut untuk melihat corak kekuatan hubungan, kewangan, kepimpinan dan cabaran hidup.',
    '**Contoh 2 — Nombor Telefon 017-4926793:** Buang angka 0 di awal, susun digit yang tinggal (`174926793`), kemudian baca pasangan bersebelahan: `1-7`, `7-4`, `4-9`, `9-2`, `2-6`, `6-7`, `7-9`, `9-3`.',
    'Berikut ialah **Kamus Lengkap 81 Pasangan Pola 2 Angka (1-1 hingga 9-9):**',
  ].join('\n\n');

  const sortedEntries = Object.entries(POLA_2_DATA).sort(([a], [b]) => {
    const [a1, a2] = a.split('-').map(Number);
    const [b1, b2] = b.split('-').map(Number);
    return a1 - b1 || a2 - b2;
  });

  const grouped = new Map<number, string[]>();
  sortedEntries.forEach(([pair, meaning]) => {
    const head = Number(pair.split('-')[0]);
    const list = grouped.get(head) ?? [];
    list.push(`- **${pair}:** ${meaning}`);
    grouped.set(head, list);
  });

  const sections = Array.from(grouped.entries()).map(
    ([head, lines]) => `**Siri Awalan ${head}**\n${lines.join('\n')}`,
  );

  return [intro, ...sections].join('\n\n');
}

function formatWarnaAuraChapter(): string {
  const auraIntro =
    '**Warna Aura** dalam Metafizik ditentukan oleh elemen asas kelahiran (Logam/Besi, Air, Api, Kayu dan Tanah). Setiap elemen mempunyai empat kategori warna: **Wow (Menyerlah & Magnet Rezeki)**, **Energi (Semangat & Produktiviti)**, **Stabil (Tenang & Harmoni)**, dan **Lemah (Kurang Sesuai / Elakkan untuk urusan penting)**.';

  const auraSections = (Object.entries(WARNA_AURA_BY_ELEMEN) as [ElemenKey, (typeof WARNA_AURA_BY_ELEMEN)[ElemenKey]][]).map(
    ([key, entry]) =>
      [
        `**${entry.label} (Elemen ${key})**`,
        `- **Warna Wow:** ${entry.wow.join(', ')}`,
        `- **Warna Energi:** ${entry.energi.join(', ')}`,
        `- **Warna Stabil:** ${entry.stabil.join(', ')}`,
        `- **Warna Lemah (Kurangkan):** ${entry.lemah.join(', ')}`,
      ].join('\n'),
  );

  const harianHeader =
    '**Panduan Warna Harian (Isnin hingga Ahad)**\nPemilihan warna pakaian mengikut getaran harian membantu menyelaraskan psikologi diri, keyakinan dan komunikasi sepanjang minggu:';

  const harianLines = WARNA_HARIAN.map((h) =>
    [
      `**Hari ${h.hari} — ${h.warna}**`,
      `- **Tema:** ${h.tema}`,
      `- **Psikologi:** ${h.psikologi}`,
      `- **Panduan Amalan:** ${h.panduan}`,
    ].join('\n'),
  );

  return [auraIntro, ...auraSections, harianHeader, ...harianLines].join('\n\n');
}

function formatBayangChapter(): string {
  const intro = [
    '**Nombor Bayang** menggambarkan sifat tersembunyi atau reaksi automatik seseorang apabila berada dalam tekanan, kemarahan atau situasi di luar jangkaan. Ia diperoleh secara terus daripada pasangan bayang bagi setiap Nombor Asas 1 hingga 9.',
    '**Nombor Cermin (Refleksi):** Berlaku apabila pasangan angka kiri dan kanan atau bahagian hari/bulan/tahun memantulkan digit berulang yang sama—contohnya tarikh lahir **11/07/2007** yang menyerlahkan refleksi angka **1, 7 dan 0**. Pemilik nombor cermin mudah peka terhadap persekitaran dan sering menjadi rujukan orang ramai.',
    '**Nombor Popular:** Jika sesuatu digit (1–9) muncul **lebih daripada 3 kali** di dalam struktur tarikh lahir atau piramid, ia menjadi Nombor Popular yang menguatkan pengaruh, daya tarikan atau ujian dominan berkaitan maksud nombor tersebut.',
  ].join('\n\n');

  const list = NOMBOR_LIST.map((num) => {
    const b = BAYANG_DATA[num];
    return `- **Asas ${b.asas} → Bayang ${b.bayang}:** ${b.keterangan}`;
  }).join('\n');

  return [intro, '**Jadual Lengkap Nombor Bayang (Asas 1–9)**\n' + list].join('\n\n');
}

function formatTenagaTerpendamChapter(): string {
  const intro =
    '**Tenaga Terpendam** merujuk kepada aspek kelemahan dalaman atau titik buta (*blind spot*) yang tersembunyi di sebalik kekuatan setiap nombor asas. Mengenal pasti tenaga ini membantu seseorang melakukan pembaikan sikap sebelum halangan kecil menjadi masalah besar.';

  const sections = NOMBOR_LIST.map((num) => {
    const t = TENAGA_TERPENDAM_DATA[num];
    const kelemahan = t.kelemahan.map((k) => `- ${k}`).join('\n');
    return `**Nombor ${t.nombor} — Kelemahan & Pembaikan**\n${kelemahan}\n\n**Langkah Pembaikan:** ${t.pembaikan}`;
  });

  return [intro, ...sections].join('\n\n');
}

function formatKerjayaChapter(): string {
  const intro =
    'Setiap elemen kelahiran mempunyai kitaran sokongan kerjaya dan perniagaan yang dibahagikan kepada **Pilihan Pertama** (paling serasi dengan sifat asal), **Pilihan Kedua** (elemen sokongan/pengimbang), dan **Pilihan Ketiga** (elemen pengembangan jangka panjang).';

  const sections = (Object.entries(KERJAYA_BY_ELEMEN) as [ElemenKey, (typeof KERJAYA_BY_ELEMEN)[ElemenKey]][]).map(
    ([elemen, choices]) => {
      const choiceText = choices
        .map(
          (c) =>
            `- **${c.turutan} (Elemen ${c.elemen}):**\n  - *Bidang Pekerjaan:* ${c.pekerjaan.join(', ')}\n  - *Idea Perniagaan:* ${c.perniagaan.join(', ')}`,
        )
        .join('\n');
      return `**Panduan Kerjaya & Perniagaan — Elemen ${elemen}**\n${choiceText}`;
    },
  );

  return [intro, ...sections].join('\n\n');
}

function formatKewanganChapter(): string {
  const intro =
    'Dalam rajah piramid tarikh lahir, titik **R** (peringkat paling bawah / akhir kitaran kiraan) menggambarkan **Tahap Wang Akhir Hayat** yang sentiasa bernilai salah satu daripada tiga angka gandaan 3: **3, 6 atau 9**. Selain itu, **Kekuatan Kewangan** turut dibaca melalui kombinasi pola tiga angka berkaitan aliran masuk dan keluar rezeki.';

  const statusR = ([3, 6, 9] as const).map((k) => {
    const s = STATUS_WANG_R[k];
    return `**Status Wang R = ${s.angka} — ${s.tajuk}** (${s.status})\n${s.huraian}\n- **Kesan Tahunan:** ${s.tahunan}`;
  });

  const kekuatan = KEKUATAN_KEWANGAN_DATA.map((item) => {
    const labelJenis =
      item.jenis === 'kukuh'
        ? 'Kukuh'
        : item.jenis === 'sederhana'
          ? 'Sederhana'
          : 'Waspada';
    return `- **${item.kumpulan}** (${item.kod.join(', ')}) — [${labelJenis}]: ${item.tafsiran}`;
  }).join('\n');

  return [intro, ...statusR, '**Jadual Pola Kekuatan Kewangan**\n' + kekuatan].join('\n\n');
}

function formatKitaranTahunanChapter(): string {
  const intro = [
    '**Kitaran Tahunan** mengira getaran semasa seseorang pada tahun tertentu menggunakan formula: `Hari Lahir + Bulan Lahir + Tahun Sasaran`, lalu diringkaskan kepada satu digit (1–9).',
    '**Contoh Kiraan (Tarikh Lahir 14-01-1980 untuk Tahun 2009):**\n- Hari = `14` → `1 + 4 = 5`\n- Bulan = `01` → `0 + 1 = 1`\n- Tahun Sasaran = `2009` → `2 + 0 + 0 + 9 = 11` → `1 + 1 = 2`\n- Jumlah Keseluruhan = `5 + 1 + 2 = 8` (Tahun Kitaran **8** — fokus tekanan, tanggungjawab & pengukuhan kewangan).',
  ].join('\n\n');

  const kitaran = NOMBOR_LIST.map((num) => {
    const k = KITARAN_TAHUNAN_DATA[num];
    return `- **Tahun Kitaran ${k.nombor} — ${k.kataKunci} (${k.status}):** ${k.nasihat}`;
  }).join('\n');

  const statusTahunan = ([3, 6, 9] as const)
    .map((k) => `- **Status Wang Tahunan ${k} (${STATUS_WANG_R[k].status}):** ${STATUS_WANG_R[k].tahunan}`)
    .join('\n');

  return [
    intro,
    '**Maksud Kitaran Tahunan 1 hingga 9**\n' + kitaran,
    '**Ringkasan Status Wang Tahunan (3, 6, 9)**\n' + statusTahunan,
  ].join('\n\n');
}

function formatRumahChapter(): string {
  const intro = [
    '**Metafizik Rumah** menilai getaran nombor kediaman atau premis perniagaan dengan menjumlahkan semua digit (dan abjad jika digunakan dalam kaedah lanjutan) sehingga menjadi satu digit (1–9).',
    '**Contoh 1 — Lot 7369:** `7 + 3 + 6 + 9 = 25` → `2 + 5 = 7` (Getaran **7** — aura penyatuan, kasih sayang dan tarikan pelanggan/tetamu).',
    '**Contoh 2 — Apartment C-1-9-7:** Ambil nilai digit `1 + 9 + 7 = 17` → `1 + 7 = 8` (jika hanya angka), atau campurkan nilai abjad C = 3 sehingga menjadi `3 + 1 + 9 + 7 = 20` → `2` (Getaran **2** — ketenangan, komunikasi dan sokongan).',
  ].join('\n\n');

  const rumahList = NOMBOR_LIST.map((num) => {
    const r = RUMAH_DATA[num];
    return `- **Rumah Nombor ${r.nombor} — ${r.ringkas}:** ${r.huraian}`;
  }).join('\n');

  const tampalList = Object.entries(TAMPAL_RUMAH_KE_7)
    .map(([asal, panduan]) => `- **Asal ${asal} → Sasaran 7:** ${panduan}`)
    .join('\n');

  return [
    intro,
    '**Tafsiran Getaran Rumah 1 hingga 9**\n' + rumahList,
    '**Teknik Tampal Nombor Rumah ke Sasaran 7 (Harmoni & Penyokong)**\n' +
      'Kaedah simbolik ini digunakan oleh pengamal sebagai ikhtiar psikologi dan penyusunan semula aura kediaman supaya jumlah getaran menghala ke angka 7:\n' +
      tampalList,
  ].join('\n\n');
}

function formatHobiChapter(): string {
  const intro =
    '**Metafizik Hobi (Biz Based on Hobby)** membimbing pengguna mengenal pasti minat semula jadi berdasarkan Nombor Asas kelahiran dan menukarkannya kepada sumber pendapatan sampingan atau kerjaya yang memberi kepuasan jiwa.';

  const list = NOMBOR_LIST.map((num) => {
    const p = ASAS_DATA[num];
    return `**Asas ${p.nombor} — ${p.lambang} (${p.elemen})**\n- **Hobi Utama:** ${p.hobi}\n- **Idea Perniagaan / Pendapatan Sampingan:** ${p.ideaSampingan.join(', ')}`;
  });

  return [intro, ...list].join('\n\n');
}

function formatDompetChapter(): string {
  const intro =
    '**Metafizik Dompet** menekankan disiplin pengurusan wang fizikal, kebersihan simpanan dan psikologi kelimpahan (*abundance mindset*). Dompet yang tersusun kemas membantu pemiliknya menghormati nilai wang dan lebih berhati-hati sebelum berbelanja.';

  const tipList = DOMPET_TIPS.map((tip, i) => `${i + 1}. ${tip}`).join('\n');

  const tambahan = [
    '**15 Prinsip & Amalan Lengkap Penjagaan Dompet:**',
    '1. Pilih warna dompet yang selari dengan aura kewangan seperti **emas, coklat gelap atau merah marun**.',
    '2. Pastikan bentuk dompet **tegap dan panjang** supaya wang kertas tidak berlipat atau renyuk.',
    '3. Susun wang kertas mengikut **turutan nilai** (kecil ke besar atau besar ke kecil) dengan wajah agong menghala ke arah yang sama.',
    '4. Utamakan dompet beruang atau berpetak **ganjil** (contoh: 11, 13, 15 atau 21 ruang/slot).',
    '5. Simpan sekeping wang simbolik seperti **USD 1** sebagai peringatan fokus rezeki antarabangsa dan disiplin simpanan.',
    '6. Simpan kepingan **emas kecil atau dinar** sebagai simbol aset kekal dan nilai yang tahan inflasi.',
    '7. Jika gemar menyimpan not khas, pilih **nombor siri berakhir/bermula `9...9` tanpa angka `0`** sebagai motivasi kekayaan berterusan.',
    '8. **Elakkan meletakkan dompet di poket belakang seluar** kerana tekanan duduk boleh merosakkan dompet dan memudaratkan tulang belakang.',
    '9. Biasakan **bersedekah pada awal pagi** sebelum berbelanja untuk menyuburkan rasa syukur dan aliran rezeki.',
    '10. **Kosongkan semua resit lama, tiket parkir, kupon tamat tempoh dan kertas sampah** daripada dompet setiap minggu.',
    '11. Jangan campurkan terlalu banyak duit syiling berat di dalam dompet wang kertas utama.',
    '12. Gunakan dompet baharu yang bersih tanpa koyakan, zip rosak atau kulit mengelupas.',
    '13. Elakkan meminjam dompet terpakai milik orang yang sedang menghadapi masalah kewangan berat.',
    '14. Sentiasa asingkan sebahagian wang khas sebagai **tabung kecemasan / tidak dibelanjakan**.',
    '15. Simpan dompet di tempat yang **bersih, tinggi dan tersusun** apabila berada di rumah—jangan campak di atas lantai atau tandas.',
  ].join('\n');

  return [intro, '**Ringkasan Panduan Asas Dompet**\n' + tipList, tambahan].join('\n\n');
}

function formatKeretaChapter(): string {
  const intro = [
    '**Metafizik Kereta & Nombor Plat** melihat keserasian kenderaan daripada sudut karakter pemandu (Nombor Asas), warna kenderaan dan jumlah digit nombor pendaftaran (plat) menggunakan pengiraan `reduceToSingleDigit`.',
    '**Contoh Kiraan Plat TV 2369:** Ambil hanya angka digit `2 + 3 + 6 + 9 = 20` → `2 + 0 = 2`. Dalam amalan lanjutan, huruf juga boleh diberi nilai mengikut jadual abjad pilihan guru, namun kaedah asas memfokuskan kepada jumlah digit utama.',
  ].join('\n\n');

  const asasKereta = NOMBOR_LIST.map((num) => {
    const p = ASAS_DATA[num];
    return `**Asas ${p.nombor} (${p.lambang})**\n- **Kecenderungan Kenderaan:** ${p.kereta.huraian}\n- **Isu / Perhatian Lazim:** ${p.kereta.masalah}\n- **Warna Kenderaan Sesuai:** ${p.kereta.warnaSesuai.join(', ')}`;
  });

  const tampalKereta = Object.entries(TAMPAL_KERETA_KE_8)
    .map(([asal, panduan]) => `- **Jumlah Plat ${asal} → Sasaran 8:** ${panduan}`)
    .join('\n');

  const amaranPlat = [
    '**Senarai Kombinasi Hujung Plat yang Dielakkan (Waspada):**',
    `- Hujung dua atau tiga angka yang sering diberi perhatian waspada: **${PLAT_DIELAKKAN.join(', ')}**`,
    `- Hujung tunggal yang kurang digalakkan dalam nota klasik: **${PLAT_HUJUNG_TUNGGAL_DIELAKKAN.join(', ')}**`,
    '*Nota: Penilaian nombor plat hanyalah panduan simbolik tambahan; keselamatan memandu, penyelenggaraan berkala dan mematuhi undang-undang jalan raya tetap menjadi keutamaan mutlak.*',
  ].join('\n');

  return [
    intro,
    ...asasKereta,
    '**Teknik Tampal Nombor Plat ke Sasaran 8 (Kukuh & Lancar)**\n' + tampalKereta,
    amaranPlat,
  ].join('\n\n');
}

function formatTelefonChapter(): string {
  const intro = [
    '**Metafizik Telefon Bimbit** mengkaji getaran nombor perhubungan yang digunakan setiap hari untuk kerjaya, perniagaan dan komunikasi. Secara asas, nombor yang menghampiri **asas 6** (contohnya gabungan `339 → 3 + 3 + 9 = 15 → 6`) dianggap melambangkan aliran rezeki, daya tarikan dan kestabilan.',
    '**Contoh Kiraan Penuh Termasuk Kod Telco (`0111 1062796`):**\n`0 + 1 + 1 + 1 + 1 + 0 + 6 + 2 + 7 + 9 + 6 = 34` → `3 + 4 = 7` (Getaran **7** — magnet sokongan dan jaringan kenalan).',
    `**Akhiran 4 Digit yang Popular & Baik:** **${TELEFON_HUJUNG_BAIK.join(', ')}**`,
    '**Peringatan:** Ramai pengamal mengelakkan nombor telefon yang **berakhir dengan angka 5** kerana dikaitkan dengan halangan, keputusan yang tertangguh atau pergerakan rezeki yang kurang lancar. Warna telefon dan sarung pelindung (*casing*) pula digalakkan selari dengan Warna Aura elemen diri.',
  ].join('\n\n');

  const coverList = NOMBOR_LIST.map((num) => {
    const p = ASAS_DATA[num];
    return `- **Asas ${p.nombor} (${p.elemen}):** ${p.coverTelefon}`;
  }).join('\n');

  const telcoTip = [
    '**Panduan Memilih Telco & Warna Peranti:**',
    '- Utamakan pelan dan rangkaian telco yang paling stabil di kawasan kerja serta mempunyai kos bulanan yang terkawal.',
    '- Pastikan 4 digit terakhir mudah disebut, kemas dan selari dengan tujuan penggunaan (bisnes: 6/9; sokongan/perhubungan: 7/2).',
    '- Bersihkan telefon, elakkan skrin retak berpanjangan dan tukar *wallpaper* kepada visual yang menaikkan semangat kerja.',
  ].join('\n');

  return [
    intro,
    '**Cadangan Warna Sarung / Cover Telefon Mengikut Asas 1–9**\n' + coverList,
    telcoTip,
  ].join('\n\n');
}

const metafizikChapters: LibraryChapter[] = [
  {
    id: 'mf-1',
    number: 1,
    title: 'Pesanan Penting & Pendahuluan',
    content: [
      'Buku rujukan **Metafizik Sains Pernomboran Islam** (hlm 1–7) disusun oleh **Xifu Ihsan Mohamad**, pengasas **Xenrich Academy & Aura 769** yang ditubuhkan pada tahun **2016**. Beliau memiliki latar belakang pendidikan **Fiqh & Usul Fiqh** dari Universiti Islam Antarabangsa Malaysia (UIAM) serta merupakan **Hafiz 15 Juz** Al-Quran.',
      '**Pendekatan & Niat Pembelajaran:** Ilmu metafizik pernomboran dalam naskhah ini dibentangkan sebagai **kajian statistik corak diri, psikologi warna, motivasi dan panduan pengurusan hidup**—bukan ilmu ramalan ghaib atau pengganti kepada tawakal kepada Allah SWT.',
      '**Tiga Peringatan Utama Pengarang:**\n1. **Perancangan & Pertikaian:** Gunakan analisis nombor untuk merancang strategi hidup yang lebih teratur, bukannya untuk mencetuskan perbalahan sesama manusia atau menuduh sesuatu nombor sebagai punca mutlak takdir.\n2. **Arah Kompas & Persekitaran:** Penilaian arah dan persekitaran berfungsi sebagai ikhtiar penyelarasan diri dan keselesaan kerja, sentiasa tertakluk kepada izin Tuhan.\n3. **Kefahaman Ilmu yang Seimbang:** Pelajari ilmu secara menyeluruh dan bertahap. Jangan menghukum sesuatu secara melulu tanpa memahami konteks keseluruhan rajah dan usaha peribadi.',
    ].join('\n\n'),
    keyTakeaways: [
      'Metafizik pernomboran adalah alat refleksi diri dan strategi, bukan kepercayaan mutlak terhadap nombor.',
      'Sentiasa utamakan akidah, ikhtiar nyata, doa dan tawakal.',
      'Tiga peringatan asas: elakkan pertikaian, fahami konteks arah, dan dalami kefahaman secara seimbang.',
    ],
    status: 'lengkap',
  },
  {
    id: 'mf-2',
    number: 2,
    title: 'Pengenalan Metafizik & Rahsia Nombor dalam Al-Quran',
    content: [
      'Bahagian ini (hlm 8–12) memperkenalkan **Metafizik** sebagai kajian yang melampaui aspek fizikal semata-mata, merangkumi **5 cabang utama**: metafizik kelahiran (tarikh lahir), metafizik nama, metafizik warna & aura, metafizik ruang/persekitaran serta metafizik kitaran masa.',
      '**Perbandingan Budaya & Tamadun:** Tamadun dunia daripada tradisi Islam, Yunani (Pythagoras), Cina (Lo Shu / Elemen) hingga Nusantara (Primbon) berkongsi pemerhatian bahawa corak angka dan masa membantu manusia memahami sifat semula jadi, kecenderungan tingkah laku serta kitaran tenaga harian.',
      '**Jadual Rahsia & Simbolik Nombor 1 hingga 9 dalam Al-Quran:**\n- **1:** Esa / Kepimpinan — *Keesaan Allah, permulaan dan ketegasan arah.*\n- **2:** Berpasangan / Keseimbangan — *Komunikasi, harmoni dan sifat saling melengkapi.*\n- **3:** Pergerakan / Kretiviti — *Ilmu, tiga fasa kehidupan dan penyebaran idea.*\n- **4:** Struktur / Asas — *Empat penjuru, disiplin, perancangan dan ketertiban.*\n- **5:** Perubahan / Pengalaman — *Lima indera, cabaran, kebebasan dan transformasi.*\n- **6:** Kasih Sayang / Kekayaan — *Tanggungjawab keluarga, kestabilan dan kesempurnaan.*\n- **7:** Rohani / Penyokong — *Tujuh petala langit dan bumi, ketenangan jiwa serta jaringan pengaruh.*\n- **8:** Tekanan / Tanggungjawab — *Ujian besar, ketabahan, pengurusan dan kekuatan material.*\n- **9:** Kejayaan / Kesempurnaan — *Kematangan, kepimpinan menyeluruh dan penutup kitaran.*',
      '**Contoh Maksud Harian (Nombor 67):** Gabungan angka **6** (rezeki/kasih sayang) dan **7** (sokongan/pengaruh) sering dikaitkan dengan tarikan pelanggan, populariti dan rezeki melalui hubungan baik dengan orang ramai.',
      '**8 Sebab Utama Mempelajari Metafizik Pernomboran:**\n1. Mengenali kekuatan dan kelemahan terpendam diri.\n2. Membantu memilih bidang kerjaya dan perniagaan yang lebih selari.\n3. Memahami gaya komunikasi pasangan, keluarga dan rakan sekerja.\n4. Merancang kewangan serta mengenal pasti tabiat kebocoran wang.\n5. Mengetahui masa terbaik untuk memulakan projek atau memperlahankan langkah.\n6. Mengurus emosi dan tekanan mengikut kitaran tahunan.\n7. Menyelaraskan warna pakaian dan persekitaran untuk motivasi.\n8. Meningkatkan kesedaran kendiri tanpa bergantung pada ramalan membuta tuli.',
    ].join('\n\n'),
    keyTakeaways: [
      'Lima cabang utama merangkumi kelahiran, nama, aura/warna, ruang dan kitaran masa.',
      'Setiap digit 1–9 membawa tema simbolik untuk muhasabah diri dan perancangan.',
      'Angka hanya berfungsi sebagai cermin kecenderungan; usaha menentukan hasil.',
    ],
    status: 'lengkap',
  },
  {
    id: 'mf-3',
    number: 3,
    title: 'Kaedah Pengiraan Tarikh Lahir & Rajah Piramid',
    content: [
      'Asas terpenting dalam Metafizik Sains Pernomboran (hlm 13–14, 33–34) ialah fungsi **`reduceToSingleDigit(n)`** yang menjumlahkan semua digit sesuatu nombor secara berulang sehingga menghasilkan satu digit tunggal antara **1 hingga 9**. Contoh: `26 → 2 + 6 = 8`, `19 → 1 + 9 = 10 → 1 + 0 = 1`.',
      '**Struktur 8 Digit Tarikh Lahir (`DD/MM/YYYY`):**\nPecahkan tarikh lahir kepada 8 pemboleh ubah: `A, B` (Hari), `C, D` (Bulan), dan `E, F, G, H` (Tahun).',
      '**Langkah 1 hingga 12 Membina Rajah Piramid:**\n1. **Baris 1 (Atas):** `I = reduce(A + B)`, `J = reduce(C + D)`, `K = reduce(E + F)`, `L = reduce(G + H)`.\n2. **Baris 2:** `M = reduce(I + J)` dan `N = reduce(K + L)`.\n3. **Baris 3 (Nombor Akar / Asas):** `O = reduce(M + N)`.\n4. **Sayap Kiri (Luar):** `U = reduce(I + M)` dan `V = reduce(J + M)`, kemudian `S = reduce(U + V)`.\n5. **Sayap Kanan (Luar):** `W = reduce(K + N)` dan `X = reduce(L + N)`, kemudian `T = reduce(W + X)`.\n6. **Tahap Akhir (Bawah):** `P = reduce(O + M)`, `Q = reduce(O + N)`, dan **Tahap Wang Akhir Hayat `R = reduce(P + Q)`**.',
      '**Contoh 1 — `26/06/1987`:**\n- `A=2, B=6, C=0, D=6, E=1, F=9, G=8, H=7`\n- Baris 1: `I = 2+6 = 8`, `J = 0+6 = 6`, `K = 1+9 = 10 → 1`, `L = 8+7 = 15 → 6`\n- Baris 2: `M = 8+6 = 14 → 5`, `N = 1+6 = 7`\n- Nombor Asas (`O`): `5+7 = 12 → 3` (Elemen **Api**)\n- Tahap Bawah: `P = 3+5 = 8`, `Q = 3+7 = 1`, `R = 8+1 = 9`.',
      '**Contoh 2 — `26/01/1971`:**\n- Baris 1: `I = 8`, `J = 1`, `K = 1`, `L = 8`\n- Baris 2: `M = 9`, `N = 9`\n- Nombor Asas (`O`): `9+9 = 18 → 9` (Elemen **Kayu**).',
      '**Kaedah Semakan Tambah Terus (Cross-Check):**\n- `20.01.1979`: `2+0+0+1+1+9+7+9 = 29 → 2+9 = 11 → 1+1 = 2` (atau mengikut pecahan baris buku tertentu, rujuk digit asal apabila ada variasi tahun 2000/0).\n- Nota contoh ringkas dalam kitab: `20.01.1979 → 3` (dengan semakan digit penuh) dan `25.06.1982`: `2+5+0+6+1+9+8+2 = 33 → 3+3 = 6`.',
      '**Ringkasan Cepat "Siapakah Saya" (Asas 1–9):**\n- **1:** Pemimpin, berdikari, tegas.\n- **2:** Penyayang, diplomat, komunikator.\n- **3:** Aktif, pantas, kreatif & berani.\n- **4:** Perancang, berilmu, sistematik.\n- **5:** Dinamik, bersemangat, sukakan cabaran.\n- **6:** Bertanggungjawab, pemurah, magnet rezeki.\n- **7:** Berpengaruh, rohani, mudah menarik sokongan.\n- **8:** Tekun, berjiwa besar, tahan tekanan.\n- **9:** Berwawasan, berkarisma, fokus kejayaan.',
    ].join('\n\n'),
    keyTakeaways: [
      'Semua jumlah dua digit wajib diringkaskan sehingga menjadi 1–9.',
      'Titik O ialah Nombor Asas kelahiran, manakala titik R ialah Tahap Wang Akhir Hayat (3, 6 atau 9).',
      'Sentiasa semak ketepatan langkah demi langkah dengan contoh 26/06/1987.',
    ],
    status: 'lengkap',
  },
  {
    id: 'mf-4',
    number: 4,
    title: 'Huraian Terperinci Nombor Akar / Asas 1–9',
    content: formatAsasFullChapter(),
    keyTakeaways: [
      'Nombor Asas 1–9 memetakan elemen (Logam, Air, Api, Kayu, Tanah), sifat positif dan cabaran peribadi.',
      'Gunakan aspek "Kontra" sebagai panduan muhasabah untuk mengimbangi karakter.',
    ],
    status: 'lengkap',
  },
  {
    id: 'mf-5',
    number: 5,
    title: 'Nombor Kombinasi / Pola 3 Angka',
    content: formatPola3Chapter(),
    keyTakeaways: [
      'Pola 3 angka dibaca daripada tiga digit bersebelahan pada rajah piramid.',
      'Kategori positif menguatkan bakat; kategori waspada mengingatkan tentang tabiat atau ujian yang perlu dikawal.',
    ],
    status: 'lengkap',
  },
  {
    id: 'mf-6',
    number: 6,
    title: 'Rajah Petak Pola 2 Rangkai & Kamus 81 Pasangan',
    content: formatPola2Chapter(),
    keyTakeaways: [
      'Kamus ini meliputi kesemua 81 pasangan pola 2 angka dari 1-1 hingga 9-9.',
      'Boleh digunakan pada rajah piramid tarikh lahir dan juga urutan digit nombor telefon.',
    ],
    status: 'lengkap',
  },
  {
    id: 'mf-7',
    number: 7,
    title: 'Warna Aura & Panduan Warna Harian',
    content: formatWarnaAuraChapter(),
    keyTakeaways: [
      'Setiap elemen mempunyai 4 kelompok warna: Wow, Energi, Stabil dan Lemah.',
      'Kombinasi warna harian Isnin hingga Ahad membantu meningkatkan psikologi dan keyakinan diri.',
    ],
    status: 'lengkap',
  },
  {
    id: 'mf-8',
    number: 8,
    title: 'Nombor Bayang & Petak Popular / Cermin',
    content: formatBayangChapter(),
    keyTakeaways: [
      'Nombor Bayang memaparkan reaksi tersembunyi ketika berada dalam tekanan.',
      'Nombor Cermin dan Nombor Popular (muncul > 3 kali) menguatkan aura atau cabaran tertentu.',
    ],
    status: 'lengkap',
  },
  {
    id: 'mf-9',
    number: 9,
    title: 'Tenaga Terpendam / Kelemahan Diri',
    content: formatTenagaTerpendamChapter(),
    keyTakeaways: [
      'Kenal pasti kelemahan terpendam sebagai titik fokus pembaikan akhlak dan disiplin.',
      'Kekuatan diri menjadi lebih stabil apabila titik buta diuruskan secara sedar.',
    ],
    status: 'lengkap',
  },
  {
    id: 'mf-10',
    number: 10,
    title: 'Pekerjaan & Perniagaan Mengikut Kitaran',
    content: formatKerjayaChapter(),
    keyTakeaways: [
      'Gunakan urutan Pilihan Pertama, Kedua dan Ketiga untuk memilih kerjaya atau perniagaan.',
      'Bakat semula jadi lebih mudah berkembang dalam ekosistem industri yang menyokong elemen diri.',
    ],
    status: 'lengkap',
  },
  {
    id: 'mf-11',
    number: 11,
    title: 'Tahap Wang Akhir Hayat & Kekuatan Kewangan',
    content: formatKewanganChapter(),
    keyTakeaways: [
      'Titik R sentiasa menghasilkan angka 3, 6 atau 9 sebagai panduan pola simpanan akhir hayat.',
      'Pola kewangan kukuh tetap memerlukan disiplin bajet, pelaburan sah dan kawalan perbelanjaan.',
    ],
    status: 'lengkap',
  },
  {
    id: 'mf-12',
    number: 12,
    title: 'Kitaran Tahunan 1–9 & Status Wang Tahunan',
    content: formatKitaranTahunanChapter(),
    keyTakeaways: [
      'Kitaran tahunan dikira dengan menjumlahkan Hari + Bulan + Tahun Sasaran.',
      'Sesuaikan strategi kerja, kewangan dan rehat mengikut tema tahunan semasa.',
    ],
    status: 'lengkap',
  },
  {
    id: 'mf-13',
    number: 13,
    title: 'Metafizik Rumah & Teknik Tampal Nombor',
    content: formatRumahChapter(),
    keyTakeaways: [
      'Getaran rumah 1–9 diringkaskan daripada digit alamat kediaman atau lot.',
      'Teknik tampal ke sasaran 7 adalah ikhtiar simbolik untuk mengharmonikan suasana rumah.',
    ],
    status: 'lengkap',
  },
  {
    id: 'mf-14',
    number: 14,
    title: 'Metafizik Hobi — Biz Based on Hobby',
    content: formatHobiChapter(),
    keyTakeaways: [
      'Mengubah minat semula jadi kepada perniagaan sampingan mengurangkan keletihan emosi.',
      'Pilih idea perniagaan kecil yang boleh dimulakan dengan modal rendah terlebih dahulu.',
    ],
    status: 'lengkap',
  },
  {
    id: 'mf-15',
    number: 15,
    title: 'Metafizik Dompet',
    content: formatDompetChapter(),
    keyTakeaways: [
      'Amalkan 15 panduan pengurusan dompet: tersusun, tegap, bebas resit lama dan warna harmoni.',
      'Disiplin menjaga dompet mencerminkan kesedaran mengurus aliran kewangan peribadi.',
    ],
    status: 'lengkap',
  },
  {
    id: 'mf-16',
    number: 16,
    title: 'Metafizik Kereta & Tampal Nombor Plat',
    content: formatKeretaChapter(),
    keyTakeaways: [
      'Nilai kereta dilihat melalui keserasian warna, karakter Asas dan jumlah digit nombor plat.',
      'Keselamatan fizikal, penyelenggaraan dan pemanduan berhemah sentiasa paling utama.',
    ],
    status: 'lengkap',
  },
  {
    id: 'mf-17',
    number: 17,
    title: 'Metafizik Telefon Bimbit',
    content: formatTelefonChapter(),
    keyTakeaways: [
      'Nombor telefon boleh dinilai secara penuh termasuk kod telco dan melalui 4 digit akhir.',
      'Asas 6 serta akhiran seperti 7699, 2769 dan 6969 menjadi pilihan popular untuk bisnes.',
    ],
    status: 'lengkap',
  },
  {
    id: 'mf-18',
    number: 18,
    title: 'Metafizik Hutang — Amaran Asas 1, 4 & 7',
    content: [
      'Bab penutup (hlm 144–148) menghimpunkan teguran dan nasihat kewangan penting mengenai **pengurusan hutang**, khususnya kepada pemilik **Asas 1, 4 dan 7**—serta sesiapa sahaja yang memiliki pola beban kewangan berulang.',
      '**Peringatan Penting (Bukan Hukum Haram Syarak):** Amaran metafizik terhadap hutang ini ialah **nasihat pengurusan risiko dan psikologi**, bukan pengharaman syarak secara mutlak. Hutang yang diurus dengan akad jelas, kemampuan bayar balik dan tujuan produktif dibenarkan dalam Islam.',
      '**Mengapa Asas 1, 4 dan 7 Perlu Lebih Berhati-hati?**\n- **Asas 1 (Logam/Pemimpin):** Cenderung membuat keputusan pantas, suka menanggung beban sendirian dan mudah terperangkap apabila keyakinan diri terlalu tinggi tanpa pelan sandaran.\n- **Asas 4 (Kayu/Perancang):** Mudah menanggung beban keluarga/rakan atau terlalu memikirkan masa depan sehingga meminjam untuk menampung komitmen orang lain.\n- **Asas 7 (Air/Penyokong):** Sifat mudah kasihan, percaya pada orang lain dan suka membantu menyebabkan risiko tinggi menjadi penjamin (*guarantor*) atau memberi hutang yang sukar dituntut kembali.',
      '**Risiko Perniagaan Consignment / Vendor:** Berhati-hati dengan model perniagaan *consignment* atau hutang stok vendor tanpa perjanjian bertulis dan rekod aliran tunai yang ketat kerana ia sering menyebabkan modal terperangkap.',
      '**Risiko Blacklist, CCRIS & CTOS:** Kelewatan bayaran ansuran yang tidak terkawal menjejaskan skor kredit jangka panjang (**CCRIS/CTOS**) serta menyukarkan pembiayaan aset produktif pada masa hadapan.',
      '**Strategi Selamat:**\n1. Utamakan prinsip **Cash and Carry (Tunai & Bawa)** bagi perbelanjaan harian dan stok bisnes kecil.\n2. Bezakan antara hutang produktif (aset yang menjana pendapatan) dan hutang konsumtif (gaya hidup).\n3. Sediakan rekod bertulis yang sah untuk setiap urusan pinjaman dan saksi yang jelas.\n4. Jika membantu orang yang benar-benar terdesak, berikan mengikut kemampuan dengan **niat sedekah** supaya hati kekal tenang dan hubungan tidak rosak.',
    ].join('\n\n'),
    keyTakeaways: [
      'Amaran hutang ialah teguran risiko & disiplin, bukan mengharamkan hutang yang sah.',
      'Asas 1, 4 dan 7 disarankan mengutamakan Cash and Carry serta mengelakkan menjadi penjamin semberono.',
      'Jaga rekod CCRIS/CTOS dan guna perjanjian bertulis bagi setiap urusan perniagaan.',
    ],
    status: 'lengkap',
  },
];

export const METAFIZIK_BOOK: LibraryBook = {
  id: 'metafizik',
  tajuk: 'Metafizik Sains Pernomboran',
  pengarang: 'Xifu Ihsan Mohamad · Xenrich Academy & Aura 769',
  sumber: 'Metafizik Sains Pernomboran Islam (Xenrich Academy, 148 hlm)',
  jumlahHalaman: 148,
  ringkasan:
    'Rujukan luar talian lengkap 18 bab merangkumi asas piramid tarikh lahir, nombor 1–9, pola 2 & 3 angka, aura warna, kerjaya, kewangan, rumah, dompet, kereta, telefon dan pengurusan hutang.',
  aksen: 'lavender',
  bab: metafizikChapters,
};

export { ELEMEN_BY_NUMBER };
