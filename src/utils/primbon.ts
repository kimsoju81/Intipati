import primbonData from '../data/primbonAdammakna.json';

export type HariMelayu =
  | 'Ahad'
  | 'Isnin'
  | 'Selasa'
  | 'Rabu'
  | 'Khamis'
  | 'Jumaat'
  | 'Sabtu';

export type PasaranJawa = 'Wage' | 'Kliwon' | 'Legi' | 'Pahing' | 'Pon';

const HARI_LIST: HariMelayu[] = [
  'Ahad',
  'Isnin',
  'Selasa',
  'Rabu',
  'Khamis',
  'Jumaat',
  'Sabtu',
];

// Disahkan: 1970-01-01 = Khamis Wage, 1945-08-17 = Jumaat Legi
const PASARAN_LIST: PasaranJawa[] = ['Wage', 'Kliwon', 'Legi', 'Pahing', 'Pon'];

export interface WetonResult {
  iso: string;
  formatted: string;
  hari: HariMelayu;
  pasaran: PasaranJawa;
  neptuHari: number;
  neptuPasaran: number;
  neptuJumlah: number;
  palintangan: (typeof primbonData.palintangan_12)[number];
}

export function getWeton(isoDate: string): WetonResult | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const utcMs = Date.UTC(year, month - 1, day);
  const dt = new Date(utcMs);
  if (
    dt.getUTCFullYear() !== year ||
    dt.getUTCMonth() !== month - 1 ||
    dt.getUTCDate() !== day
  ) {
    return null;
  }

  const daysSinceEpoch = Math.floor(utcMs / 86400000);
  const hari = HARI_LIST[dt.getUTCDay()];
  const pasaranIdx = ((daysSinceEpoch % 5) + 5) % 5;
  const pasaran = PASARAN_LIST[pasaranIdx];

  const neptuHari = primbonData.neptu_hari[hari];
  const neptuPasaran = primbonData.neptu_pasaran[pasaran];
  const neptuJumlah = neptuHari + neptuPasaran;

  const palintangan =
    primbonData.palintangan_12.find((p) => p.neptu === neptuJumlah) ??
    primbonData.palintangan_12[0];

  const dd = String(day).padStart(2, '0');
  const mm = String(month).padStart(2, '0');

  return {
    iso: `${year}-${mm}-${dd}`,
    formatted: `${dd}/${mm}/${year}`,
    hari,
    pasaran,
    neptuHari,
    neptuPasaran,
    neptuJumlah,
    palintangan,
  };
}

export function calculateJodoh(iso1: string, iso2: string) {
  const w1 = getWeton(iso1);
  const w2 = getWeton(iso2);
  if (!w1 || !w2) return null;
  const jumlah = w1.neptuJumlah + w2.neptuJumlah;
  const baki = jumlah % 8; // 0 = Pesthi
  const hasil =
    primbonData.jodoh_mod_8.find((j) => j.baki === baki) ??
    primbonData.jodoh_mod_8[0];
  return { w1, w2, jumlah, baki, hasil };
}

export interface JodohMethodResult {
  id: string;
  tajuk: string;
  rumus: string;
  bakiLabel: string;
  kategori: string;
  huraian: string;
  bintang: number; // 1–5
}

export type UsiaKategori = 'Sri' | 'Lungguh' | 'Gedong' | 'Petek' | 'Pati';

export interface UsiaPerkahwinanPhase {
  mula: number;
  tamat: number;
  julat: string;
  kategori: UsiaKategori;
  warna: 'emerald' | 'amber' | 'lavender' | 'rose' | 'slate';
  huraian: string;
}

export interface JodohLengkapResult {
  w1: WetonResult;
  w2: WetonResult;
  jumlah: number;
  kaedah: JodohMethodResult[];
  petunganPitu: JodohMethodResult;
  skorPurata: number;
  ringkasanKeseluruhan: string;
  usiaPerkahwinan: UsiaPerkahwinanPhase[];
}

interface PairEntry {
  kategori: string;
  huraian: string;
  bintang: number;
}

// ============================================================================
// KAEDAH 1: Neptu Masing-Masing Bahagi 9 (Kitab Primbon Betaljemur Adammakna No. 15)
// 45 pasangan lengkap (min-max bagi 1..9) dalam Bahasa Melayu baku
// ============================================================================
const JODOH_MOD_9_PAIR_MAP: Record<string, PairEntry> = {
  '1-1': {
    kategori: 'Baik & Saling Mencintai',
    huraian: 'Rumah tangga dilimpahi kasih sayang yang tulus dan kedua-dua pasangan saling mencintai serta memahami.',
    bintang: 4,
  },
  '1-2': {
    kategori: 'Baik',
    huraian: 'Perjalanan rumah tangga berada dalam keadaan baik, tenang dan mudah mendapat keserasian.',
    bintang: 4,
  },
  '1-3': {
    kategori: 'Kuat & Jauh Rezekinya',
    huraian: 'Ikatan pasangan kukuh, namun rezeki sering datang melalui usaha jauh atau memerlukan ketekunan jangka panjang.',
    bintang: 3,
  },
  '1-4': {
    kategori: 'Banyak Celakanya',
    huraian: 'Rumah tangga berisiko menghadapi banyak dugaan dan halangan berat jika kurang kesabaran serta musyawarah.',
    bintang: 1,
  },
  '1-5': {
    kategori: 'Berpisah / Bercerai',
    huraian: 'Rawan perselisihan tajam yang boleh membawa kepada perpisahan; perlu mengawal ego dan menjaga komunikasi.',
    bintang: 1,
  },
  '1-6': {
    kategori: 'Jauh Rezekinya',
    huraian: 'Aliran rezeki memerlukan ikhtiar lebih gigih atau datang dari luar kebiasaan; urus perbelanjaan dengan berhemat.',
    bintang: 2,
  },
  '1-7': {
    kategori: 'Banyak Musuh',
    huraian: 'Mudah mengundang rasa cemburu atau tentangan daripada pihak luar; pelihara adab dan jangan dedahkan hal rumah tangga.',
    bintang: 2,
  },
  '1-8': {
    kategori: 'Sengsara',
    huraian: 'Menghadapi ujian kesukaran hidup yang mencabar; perlu saling menguatkan, berdoa dan menyusun strategi bersama.',
    bintang: 1,
  },
  '1-9': {
    kategori: 'Menjadi Tempat Berlindung',
    huraian: 'Pasangan menjadi tempat bernaung, sumber ketenangan serta pelindung yang dipercayai oleh keluarga dan masyarakat.',
    bintang: 5,
  },
  '2-2': {
    kategori: 'Selamat',
    huraian: 'Kehidupan rumah tangga selamat, terpelihara dan tenang dalam menempuh perubahan hidup bersama.',
    bintang: 4,
  },
  '2-3': {
    kategori: 'Salah Seorang Cepat Meninggal',
    huraian: 'Peringatan tradisional mengenai ujian usia atau perpisahan awal; utamakan penjagaan kesihatan dan doa kesejahteraan.',
    bintang: 1,
  },
  '2-4': {
    kategori: 'Banyak Godaan',
    huraian: 'Rumah tangga sering diuji oleh pelbagai godaan luaran dan emosi; kukuhkan kejujuran serta kesetiaan bersama.',
    bintang: 2,
  },
  '2-5': {
    kategori: 'Banyak Mengalami Marabahaya',
    huraian: 'Rumah tangga banyak mengalami marabahaya dan rintangan tidak dijangka; sentiasa berwaspada, berdoa dan elakkan keputusan terburu-buru.',
    bintang: 1,
  },
  '2-6': {
    kategori: 'Cepat Kaya',
    huraian: 'Berpotensi meraih kemajuan kewangan yang pantas dan mudah mengumpulkan harta hasil kerjasama kedua-dua pihak.',
    bintang: 5,
  },
  '2-7': {
    kategori: 'Ujian Zuriat (Anak Sering Diuji)',
    huraian: 'Peringatan tradisional berkaitan ujian kesihatan atau keselamatan zuriat; perbanyakkan ikhtiar, penjagaan rapi dan doa perlindungan.',
    bintang: 1,
  },
  '2-8': {
    kategori: 'Murah Rezeki',
    huraian: 'Pintu rezeki terbuka luas dan mudah mendapat sokongan dalam memenuhi keperluan rumah tangga.',
    bintang: 4,
  },
  '2-9': {
    kategori: 'Banyak Rezeki',
    huraian: 'Dikurniakan kelapangan rezeki yang banyak dan kemudahan dalam membina keselesaan keluarga.',
    bintang: 4,
  },
  '3-3': {
    kategori: 'Miskin / Sempit',
    huraian: 'Cenderung berdepan kesempitan ekonomi jika tidak berdisiplin; utamakan tabungan tetap dan elakkan pembaziran.',
    bintang: 2,
  },
  '3-4': {
    kategori: 'Banyak Celakanya',
    huraian: 'Kerap berhadapan halangan dan musibah kecil mahupun besar; tangani setiap keputusan dengan cermat dan tenang.',
    bintang: 1,
  },
  '3-5': {
    kategori: 'Cepat Berpisah / Bercerai',
    huraian: 'Rawan pertelingkahan pantas yang menggugat keutuhan ikatan; belajar bertolak ansur sebelum isu kecil membesar.',
    bintang: 1,
  },
  '3-6': {
    kategori: 'Mendapat Anugerah',
    huraian: 'Dikurniakan keberkatan, anugerah dan kemudahan yang baik dalam kehidupan berkeluarga.',
    bintang: 5,
  },
  '3-7': {
    kategori: 'Banyak Celakanya',
    huraian: 'Menghadapi pelbagai ujian dan rintangan berulang; perbanyakkan kesabaran, sedekah dan saling melindungi.',
    bintang: 1,
  },
  '3-8': {
    kategori: 'Salah Seorang Cepat Meninggal',
    huraian: 'Peringatan tradisional tentang ujian berat pada ikatan pasangan; hargai setiap masa bersama dan jaga kesihatan.',
    bintang: 1,
  },
  '3-9': {
    kategori: 'Banyak Rezeki',
    huraian: 'Dikurniakan rezeki yang luas serta peluang kemajuan ekonomi yang baik apabila diurus dengan amanah.',
    bintang: 4,
  },
  '4-4': {
    kategori: 'Sering Sakit',
    huraian: 'Peringatan supaya memberi perhatian serius terhadap kesihatan tubuh badan dan ketenangan emosi pasangan.',
    bintang: 2,
  },
  '4-5': {
    kategori: 'Diselimuti Banyak Godaan',
    huraian: 'Rumah tangga diselimuti banyak godaan dan ujian kesetiaan; jaga batasan pergaulan serta kekalkan komunikasi telus.',
    bintang: 2,
  },
  '4-6': {
    kategori: 'Banyak Rezeki',
    huraian: 'Mudah menerima kelapangan rezeki dan sokongan yang baik dalam membina kestabilan keluarga.',
    bintang: 4,
  },
  '4-7': {
    kategori: 'Miskin / Sempit',
    huraian: 'Memerlukan disiplin kerja keras dan pengurusan kewangan ketat agar tidak terus dihimpit kesempitan.',
    bintang: 2,
  },
  '4-8': {
    kategori: 'Mengalami Banyak Rintangan',
    huraian: 'Perjalanan rumah tangga menghadapi banyak rintangan dalam usaha atau persefahaman; hadapi dengan tabah dan teratur.',
    bintang: 2,
  },
  '4-9': {
    kategori: 'Salah Seorang Kalah',
    huraian: 'Cenderung berlaku ketidakseimbangan peranan atau salah seorang mudah tertekan; amalkan keadilan dan saling menghargai.',
    bintang: 2,
  },
  '5-5': {
    kategori: 'Keberuntungan Terus-Menerus',
    huraian: 'Mengalami keberuntungan terus-menerus, mudah menemui peluang baik dan hidup dalam suasana memberangsangkan.',
    bintang: 5,
  },
  '5-6': {
    kategori: 'Murah Rezeki',
    huraian: 'Murah rezeki dan dimudahkan dalam segala usaha mencari nafkah serta membangunkan ekonomi keluarga.',
    bintang: 4,
  },
  '5-7': {
    kategori: 'Mata Pencarian Tetap Terus Ada',
    huraian: 'Sumber pendapatan dan mata pencarian tetap terus ada dan berkekalan sepanjang kehidupan berumah tangga.',
    bintang: 4,
  },
  '5-8': {
    kategori: 'Mengalami Banyak Rintangan',
    huraian: 'Mengalami banyak rintangan dalam kerjaya mahupun keharmonian; perlu perancangan teliti dan kesepakatan bersama.',
    bintang: 2,
  },
  '5-9': {
    kategori: 'Banyak Mendapat Rezeki',
    huraian: 'Banyak mendapat rezeki serta kelapangan hidup apabila kedua-duanya bekerjasama dengan jujur dan bersyukur.',
    bintang: 4,
  },
  '6-6': {
    kategori: 'Banyak Celakanya',
    huraian: 'Berdepan banyak dugaan dan ujian berat; kawal emosi, elakkan persengketaan dan perbanyakkan doa perlindungan.',
    bintang: 1,
  },
  '6-7': {
    kategori: 'Rukun Damai / Tenteram',
    huraian: 'Hidup rukun damai, tenteram dan saling memahami sehingga mewujudkan suasana keluarga yang harmoni.',
    bintang: 5,
  },
  '6-8': {
    kategori: 'Banyak Musuh',
    huraian: 'Mudah berdepan hasad dengki atau permusuhan dari sekeliling; jaga tutur kata dan rahsia keluarga dengan baik.',
    bintang: 2,
  },
  '6-9': {
    kategori: 'Sengsara',
    huraian: 'Menempuh cabaran hidup yang sukar; perlukan kesabaran tinggi, disiplin kewangan dan sokongan emosi berterusan.',
    bintang: 1,
  },
  '7-7': {
    kategori: 'Terhukum Oleh Pasangannya',
    huraian: 'Kecenderungan salah seorang bersikap terlalu keras atau mengongkong pasangan; utamakan kelembutan dan empati.',
    bintang: 2,
  },
  '7-8': {
    kategori: 'Terhalang Kerana Diri Sendiri',
    huraian: 'Mendapat halangan atau kesusahan akibat kesilapan sendiri; amalkan muhasabah diri dan elakkan tindakan melulu.',
    bintang: 2,
  },
  '7-9': {
    kategori: 'Perjodohannya Kekal',
    huraian: 'Ikatan perjodohan yang kuat, setia dan berkekalan hingga ke usia tua dengan rasa saling menghormati.',
    bintang: 5,
  },
  '8-8': {
    kategori: 'Dicintai Orang Lain',
    huraian: 'Pasangan yang disenangi, dihormati dan dicintai oleh ahli keluarga serta masyarakat sekeliling.',
    bintang: 4,
  },
  '8-9': {
    kategori: 'Banyak Celakanya',
    huraian: 'Berdepan banyak dugaan dan ujian luar jangka; utamakan kewaspadaan, doa keselamatan dan sikap bertimbang rasa.',
    bintang: 1,
  },
  '9-9': {
    kategori: 'Susah Rezeki',
    huraian: 'Agak sukar mengumpulkan rezeki jika kurang perancangan; kukuhkan disiplin menyimpan dan kurangkan perbelanjaan tidak perlu.',
    bintang: 2,
  },
};

// ============================================================================
// KAEDAH 2: Berdasarkan Hari Lahir Pasangan (Betaljemur Adammakna No. 17)
// 28 pasangan tidak mengikut susunan (Ahad–Sabtu)
// ============================================================================
const HARI_PAIR_SCORES: Record<string, PairEntry> = {
  'Ahad-Ahad': {
    kategori: 'Sakit / Dugaan',
    huraian: 'Sering berdepan ujian kesihatan atau dugaan rumah tangga; utamakan penjagaan kesihatan dan saling bertolak ansur.',
    bintang: 2,
  },
  'Ahad-Isnin': {
    kategori: 'Banyak Penyakit',
    huraian: 'Cenderung diuji oleh masalah kesihatan dalam keluarga; amalkan gaya hidup sihat serta saling menjaga kebajikan.',
    bintang: 2,
  },
  'Ahad-Selasa': {
    kategori: 'Miskin / Sempit',
    huraian: 'Ujian kesempitan ekonomi; perlukan pengurusan kewangan yang ketat, berhemat dan usaha bersama yang konsisten.',
    bintang: 2,
  },
  'Ahad-Rabu': {
    kategori: 'Selamat',
    huraian: 'Rumah tangga berada dalam keadaan selamat, tenang dan dipermudahkan urusan kehidupan bersama.',
    bintang: 4,
  },
  'Ahad-Khamis': {
    kategori: 'Bertengkar',
    huraian: 'Mudah berlaku pertengkaran jika keegoan dibiarkan; utamakan perbincangan tenang dan kesediaan mengalah.',
    bintang: 2,
  },
  'Ahad-Jumaat': {
    kategori: 'Yuwana (Selamat Walaupun Difitnah)',
    huraian: 'Tetap selamat dan utuh walaupun berdepan fitnah atau kata-kata negatif orang lain; pelihara kepercayaan sesama pasangan.',
    bintang: 3,
  },
  'Ahad-Sabtu': {
    kategori: 'Miskin',
    huraian: 'Menghadapi cabaran kesempitan rezeki; bina disiplin simpanan bulanan dan rancang perbelanjaan keluarga dengan cermat.',
    bintang: 2,
  },
  'Isnin-Isnin': {
    kategori: 'Tidak Baik',
    huraian: 'Kurang serasi menurut petungan hari lahir; perlukan kesabaran tambahan dan komunikasi terbuka dalam hal rumah tangga.',
    bintang: 2,
  },
  'Isnin-Selasa': {
    kategori: 'Selamat',
    huraian: 'Rumah tangga terpelihara dan selamat; pasangan mampu saling melengkapi dengan baik.',
    bintang: 4,
  },
  'Isnin-Rabu': {
    kategori: 'Anak Perempuan',
    huraian: 'Pertanda baik dalam tradisi Primbon, cenderung dikurniakan zuriat perempuan serta suasana keluarga yang lembut.',
    bintang: 4,
  },
  'Isnin-Khamis': {
    kategori: 'Disayang',
    huraian: 'Pasangan yang sangat baik, penuh kasih sayang dan disenangi oleh keluarga serta masyarakat sekeliling.',
    bintang: 5,
  },
  'Isnin-Jumaat': {
    kategori: 'Yuwana (Selamat Walaupun Difitnah)',
    huraian: 'Rumah tangga selamat walaupun menghadapi fitnah atau tekanan pihak luar; utamakan kesetiaan dan ketenangan hati.',
    bintang: 3,
  },
  'Isnin-Sabtu': {
    kategori: 'Berkat',
    huraian: 'Rezeki sentiasa berkat — selalu cukup untuk keperluan keluarga walaupun pendapatan kelihatan sedikit.',
    bintang: 4,
  },
  'Selasa-Selasa': {
    kategori: 'Tidak Baik',
    huraian: 'Kurang serasi kerana kedua-duanya berwatak tegas; tetapkan batas komunikasi tenang apabila berbeza pandangan.',
    bintang: 2,
  },
  'Selasa-Rabu': {
    kategori: 'Kaya',
    huraian: 'Berpotensi meraih kemewahan, kemajuan harta dan kedudukan kewangan yang sangat kukuh.',
    bintang: 5,
  },
  'Selasa-Khamis': {
    kategori: 'Kaya',
    huraian: 'Gabungan yang amat baik bagi kemakmuran ekonomi dan kejayaan usaha jangka panjang bersama.',
    bintang: 5,
  },
  'Selasa-Jumaat': {
    kategori: 'Bercerai / Berpotensi Berpisah',
    huraian: 'Peringatan keras terhadap risiko perpisahan jika salah faham dibiarkan berlarutan; perbanyakkan sabar dan musyawarah.',
    bintang: 1,
  },
  'Selasa-Sabtu': {
    kategori: 'Sering Bertengkar',
    huraian: 'Kerap berlaku perselisihan faham dalam hal harian; kawal emosi dan elakkan kata-kata yang melukakan hati.',
    bintang: 2,
  },
  'Rabu-Rabu': {
    kategori: 'Tidak Baik',
    huraian: 'Kurang serasi menurut petungan hari; perlukan kesepakatan jelas dan saling menghargai peranan masing-masing.',
    bintang: 2,
  },
  'Rabu-Khamis': {
    kategori: 'Yuwana (Selamat)',
    huraian: 'Selamat, tenteram dan terpelihara walaupun berdepan fitnah atau gangguan daripada pihak luar.',
    bintang: 4,
  },
  'Rabu-Jumaat': {
    kategori: 'Yuwana (Selamat)',
    huraian: 'Rumah tangga selamat dan harmoni; tetap tenang meskipun menerima kata-kata sumbang dari luar.',
    bintang: 4,
  },
  'Rabu-Sabtu': {
    kategori: 'Baik',
    huraian: 'Gandingan hari lahir yang baik, matang dan praktikal dalam membina kestabilan keluarga.',
    bintang: 4,
  },
  'Khamis-Khamis': {
    kategori: 'Yuwana (Selamat)',
    huraian: 'Selamat dan kukuh; kedua-duanya mampu menempuh dugaan serta menepis fitnah dengan tenang.',
    bintang: 4,
  },
  'Khamis-Jumaat': {
    kategori: 'Yuwana (Selamat)',
    huraian: 'Selamat, sejahtera dan terpelihara daripada hasad mahupun fitnah persekitaran.',
    bintang: 4,
  },
  'Khamis-Sabtu': {
    kategori: 'Bercerai / Dugaan Berat',
    huraian: 'Peringatan tradisional mengenai dugaan berat dan risiko perpisahan; utamakan kejujuran, kelembutan dan doa bersama.',
    bintang: 1,
  },
  'Jumaat-Jumaat': {
    kategori: 'Miskin',
    huraian: 'Cenderung berdepan ujian kesempitan kewangan jika kurang disiplin; susun bajet dan simpanan bersama secara konsisten.',
    bintang: 2,
  },
  'Jumaat-Sabtu': {
    kategori: 'Celaka / Dugaan',
    huraian: 'Berdepan rintangan dan ujian berat dalam kehidupan berumah tangga; banyakkan bersabar, berwaspada dan berdoa.',
    bintang: 1,
  },
  'Sabtu-Sabtu': {
    kategori: 'Tidak Baik',
    huraian: 'Kurang serasi kerana kedua-duanya berpendirian keras; perlukan kelapangan dada dan ruang bertenang.',
    bintang: 2,
  },
};

// ============================================================================
// KAEDAH 3: Berdasarkan Pasaran Lahir (15 Gabungan Pasaran)
// ============================================================================
const PASARAN_ORDER: PasaranJawa[] = ['Legi', 'Pahing', 'Pon', 'Wage', 'Kliwon'];

const PASARAN_PAIR_MAP: Record<string, PairEntry> = {
  'Kliwon-Kliwon': {
    kategori: 'Sujanan',
    huraian: 'Rawan pertengkaran, kecurigaan atau ketidaksetiaan; utamakan ketelusan penuh, kejujuran dan menjaga batasan pergaulan.',
    bintang: 2,
  },
  'Legi-Kliwon': {
    kategori: 'Macan Ketawang',
    huraian: 'Penuh dinamika dan sering berdebat sesama sendiri, tetapi disegani oleh orang luar dan memiliki maruah keluarga yang kuat.',
    bintang: 3,
  },
  'Pahing-Kliwon': {
    kategori: 'Larasati',
    huraian: 'Sangat harmoni dan saling memahami perasaan pasangan; mudah membina rumah tangga yang damai serta penuh kasih sayang.',
    bintang: 5,
  },
  'Pon-Kliwon': {
    kategori: 'Aras Tuding',
    huraian: 'Menghadapi banyak dugaan dan cabaran hidup, tetapi sentiasa terbuka jalan penyelesaian apabila kedua-duanya bekerjasama.',
    bintang: 3,
  },
  'Wage-Kliwon': {
    kategori: 'Padu',
    huraian: 'Mudah berselisih pendapat dalam perkara harian; elakkan berdebat ketika marah dan amalkan sifat saling mengalah.',
    bintang: 2,
  },
  'Legi-Legi': {
    kategori: 'Rukun & Sejahtera',
    huraian: 'Kedua-duanya berhati lembut, ikhlas dan pemurah; mudah menikmati suasana rumah tangga yang tenang dan disenangi ramai.',
    bintang: 4,
  },
  'Legi-Pahing': {
    kategori: 'Gendhong Sri',
    huraian: 'Melambangkan limpahan rezeki dan keseimbangan watak; saling melengkapi dalam membina kemakmuran keluarga.',
    bintang: 5,
  },
  'Legi-Pon': {
    kategori: 'Tenteram & Stabil',
    huraian: 'Kelembutan Legi mengimbangi ketegasan Pon; kehidupan rumah tangga cenderung stabil, teratur dan saling menghormati.',
    bintang: 4,
  },
  'Legi-Wage': {
    kategori: 'Sabar & Berkat',
    huraian: 'Memerlukan kesabaran menghadapi ketegasan Wage, namun kelembutan Legi membawa keberkatan jika kedua-duanya bertolak ansur.',
    bintang: 3,
  },
  'Pahing-Pahing': {
    kategori: 'Keras Sama Keras',
    huraian: 'Kedua-duanya bercita-cita tinggi dan kuat kemahuan; elakkan perebutan kuasa dan belajar mendengar pandangan pasangan.',
    bintang: 2,
  },
  'Pahing-Pon': {
    kategori: 'Mulia & Berwibawa',
    huraian: 'Pasangan yang menjaga maruah, dihormati masyarakat serta mempunyai daya usaha yang baik dalam mencapai matlamat.',
    bintang: 4,
  },
  'Pahing-Wage': {
    kategori: 'Ujian Ego & Kewangan',
    huraian: 'Mudah teruji oleh perbezaan cara mengurus perbelanjaan dan ketegasan pendirian; tetapkan persetujuan bajet secara telus.',
    bintang: 2,
  },
  'Pon-Pon': {
    kategori: 'Teguh Pendirian',
    huraian: 'Kedua-duanya berkeyakinan tinggi dan berprinsip; serasi apabila berkongsi visi yang sama tanpa saling menguasai.',
    bintang: 3,
  },
  'Pon-Wage': {
    kategori: 'Cekal & Berhemat',
    huraian: 'Gandingan praktikal yang tekun bekerja, berdisiplin dan mampu membina kestabilan keluarga dalam jangka panjang.',
    bintang: 4,
  },
  'Wage-Wage': {
    kategori: 'Keras Hati & Tekun',
    huraian: 'Sama-sama teguh pendirian dan tabah menghadapi kesusahan; suburkan kelembutan tutur kata agar hubungan tidak terasa kaku.',
    bintang: 3,
  },
};

// ============================================================================
// KAEDAH 4: Jumlah Neptu Bahagi 4 (Betaljemur Adammakna No. 16)
// ============================================================================
const JODOH_MOD_4: Record<number, PairEntry> = {
  1: {
    kategori: 'Gonto',
    huraian: 'Sedikit atau sukar mendapat zuriat. Dijadikan panduan agar terus berikhtiar, berdoa dan saling menguatkan emosi.',
    bintang: 2,
  },
  2: {
    kategori: 'Gembili',
    huraian: 'Banyak zuriat dan suasana keluarga besar yang meriah serta penuh sokongan kasih sayang.',
    bintang: 4,
  },
  3: {
    kategori: 'Sri',
    huraian: 'Rezeki berlimpah, sejahtera dan dipermudahkan dalam memenuhi keperluan rumah tangga bersama.',
    bintang: 4,
  },
  4: {
    kategori: 'Punggel',
    huraian: 'Dugaan perpisahan atau kematian. Menjadi peringatan supaya memelihara kesihatan, kesetiaan dan doa keselamatan keluarga.',
    bintang: 1,
  },
};

// ============================================================================
// KAEDAH 5: Jumlah Neptu Bahagi 5
// ============================================================================
const JODOH_MOD_5: Record<number, PairEntry> = {
  1: {
    kategori: 'Sri',
    huraian: 'Rezeki berlimpah dan kehidupan rumah tangga cenderung lancar apabila diurus dengan amanah serta kesyukuran.',
    bintang: 4,
  },
  2: {
    kategori: 'Dana',
    huraian: 'Kaya dan berharta; memiliki potensi simpanan serta pengumpulan aset yang baik hasil kerjasama pasangan.',
    bintang: 4,
  },
  3: {
    kategori: 'Lara',
    huraian: 'Halangan penyakit atau ujian kesihatan dan keletihan emosi; utamakan penjagaan kesihatan serta empati sesama pasangan.',
    bintang: 2,
  },
  4: {
    kategori: 'Pati',
    huraian: 'Halangan berat atau dugaan maut dan konflik besar; hadapi dengan kesabaran, kewaspadaan dan perbincangan matang.',
    bintang: 1,
  },
  5: {
    kategori: 'Lungguh',
    huraian: 'Rumah tangga kukuh, selamat dan memperoleh kedudukan yang stabil serta dihormati masyarakat.',
    bintang: 4,
  },
};

// ============================================================================
// KAEDAH 6: Jumlah Neptu Bahagi 8
// ============================================================================
const JODOH_MOD_8_MAP: Record<number, PairEntry> = {
  1: {
    kategori: 'Pegat',
    huraian: 'Berdepan masalah ekonomi, komunikasi atau kecurangan yang rawan membawa kepada perceraian; perlukan kesabaran tinggi dan kejujuran penuh.',
    bintang: 1,
  },
  2: {
    kategori: 'Ratu',
    huraian: 'Dihormati ramai dan bahagia; pasangan serasi yang saling memuliakan dan menjadi teladan kepada sekeliling.',
    bintang: 5,
  },
  3: {
    kategori: 'Jodoh',
    huraian: 'Harmonis, saling menerima kelebihan serta kekurangan pasangan secara tulus dan kekal hingga ke hari tua.',
    bintang: 5,
  },
  4: {
    kategori: 'Topo',
    huraian: 'Susah dan penuh ujian penyesuaian di awal perkahwinan, namun dikurniakan keselesaan dan kebahagiaan di kemudian hari.',
    bintang: 3,
  },
  5: {
    kategori: 'Tinari',
    huraian: 'Mudah mendapat rezeki dan bahagia; jalan usaha terbuka luas dan tidak mudah terputus harapan.',
    bintang: 4,
  },
  6: {
    kategori: 'Padu',
    huraian: 'Sering bertengkar dalam urusan harian tetapi lazimnya tidak sampai bercerai; kawal ego dan hentikan perdebatan ketika marah.',
    bintang: 2,
  },
  7: {
    kategori: 'Sujanan',
    huraian: 'Sering bertengkar, tidak harmoni dan rawan ketidaksetiaan atau kecurangan; pelihara kepercayaan dan batasan pergaulan.',
    bintang: 1,
  },
  8: {
    kategori: 'Pesthi',
    huraian: 'Rukun, tenang dan damai hingga ke hari tua; sebarang masalah yang datang tidak merosakkan kasih sayang yang terbina.',
    bintang: 5,
  },
};

// ============================================================================
// KAEDAH 7 & PETUNGAN PITU (PANCASUDHA): Betaljemur Adammakna No. 22
// ============================================================================
const JODOH_PANCASUDHA_7: Record<number, PairEntry> = {
  1: {
    kategori: 'Wasesa Segara',
    huraian: 'Berbudi luhur, pemaaf, berwibawa dan memiliki keluasan rezeki serta lapang dada dalam mengemudi keluarga.',
    bintang: 5,
  },
  2: {
    kategori: 'Tunggak Semi',
    huraian: 'Rezeki terus tumbuh kembali dan mudah didapati walaupun pernah melalui fasa kesempitan.',
    bintang: 4,
  },
  3: {
    kategori: 'Satria Wibawa',
    huraian: 'Memperoleh kemuliaan, penghormatan serta keluhuran budi dalam keluarga dan masyarakat.',
    bintang: 5,
  },
  4: {
    kategori: 'Sumur Sinaba',
    huraian: 'Menjadi sumber kebijaksanaan, pengetahuan dan tempat rujukan bagi ahli keluarga serta orang sekeliling.',
    bintang: 4,
  },
  5: {
    kategori: 'Satria Wirang',
    huraian: 'Sering menanggung malu, kesusahan atau ujian nama baik; pelihara akhlak, adab dan kerendahan hati.',
    bintang: 2,
  },
  6: {
    kategori: 'Bumi Kapethak',
    huraian: 'Tabah, rajin bekerja, menjaga kebersihan dan tahan menempuh ujian hidup meskipun hatinya kadangkala mudah kalut.',
    bintang: 3,
  },
  7: {
    kategori: 'Lebu Katiup Angin',
    huraian: 'Sengsara, hajat sukar tercapai dan kerap berpindah-randah; perlukan perancangan rapi, disiplin kewangan dan ketabahan.',
    bintang: 1,
  },
};

// ============================================================================
// RAMALAN USIA PERKAHWINAN (0–70 TAHUN): 5 Kategori Sahaja (Sri, Lungguh, Gedong, Petek, Pati)
// ============================================================================
export const USIA_5_CATEGORIES: Array<{
  kategori: UsiaKategori;
  warna: UsiaPerkahwinanPhase['warna'];
  maksudRingkas: string;
  huraian: string;
}> = [
  {
    kategori: 'Sri',
    warna: 'emerald',
    maksudRingkas: 'Sejahtera & bahagia',
    huraian: 'Fasa sejahtera dan bahagia; keharmonian keluarga serta kelancaran rezeki amat dirasai.',
  },
  {
    kategori: 'Lungguh',
    warna: 'lavender',
    maksudRingkas: 'Sedikit lebih baik / kukuh',
    huraian: 'Fasa sedikit lebih baik dan kukuh; kedudukan rumah tangga semakin stabil serta dihormati.',
  },
  {
    kategori: 'Gedong',
    warna: 'emerald',
    maksudRingkas: 'Berkecukupan / mapan',
    huraian: 'Fasa berkecukupan dan mapan; usaha bersama membuahkan kestabilan kewangan serta aset keluarga.',
  },
  {
    kategori: 'Petek',
    warna: 'amber',
    maksudRingkas: 'Sering berselisih',
    huraian: 'Fasa sering berselisih faham dalam hal harian; utamakan kesabaran, tolak ansur dan komunikasi lembut.',
  },
  {
    kategori: 'Pati',
    warna: 'rose',
    maksudRingkas: 'Ada banyak masalah / dugaan',
    huraian: 'Fasa ada banyak masalah dan dugaan berat; perbanyakkan sabar, jaga kesihatan serta kukuhkan doa bersama.',
  },
];

function getSortedPairKey(a: string, b: string, order: string[]): string {
  const ia = order.indexOf(a);
  const ib = order.indexOf(b);
  return ia <= ib ? `${a}-${b}` : `${b}-${a}`;
}

export function calculateJodohLengkap(iso1: string, iso2: string): JodohLengkapResult | null {
  const w1 = getWeton(iso1);
  const w2 = getWeton(iso2);
  if (!w1 || !w2) return null;

  const jumlah = w1.neptuJumlah + w2.neptuJumlah;

  // 1. Neptu masing-masing bahagi 9 (mod 9) — susun [min, max] supaya simetri
  const baki9A = w1.neptuJumlah % 9 || 9;
  const baki9B = w2.neptuJumlah % 9 || 9;
  const min9 = Math.min(baki9A, baki9B);
  const max9 = Math.max(baki9A, baki9B);
  const info9 = JODOH_MOD_9_PAIR_MAP[`${min9}-${max9}`];

  // 2. Hari lahir berpasangan (Ahad–Sabtu, simetri)
  const hariKey = getSortedPairKey(w1.hari, w2.hari, HARI_LIST);
  const infoHari = HARI_PAIR_SCORES[hariKey];

  // 3. Pasaran lahir berpasangan (15 gabungan, simetri)
  const pasaranKey = getSortedPairKey(w1.pasaran, w2.pasaran, PASARAN_ORDER);
  const infoPasaran = PASARAN_PAIR_MAP[pasaranKey];

  // 4. Jumlah neptu bahagi 4
  const baki4 = jumlah % 4 || 4;
  const info4 = JODOH_MOD_4[baki4];

  // 5. Jumlah neptu bahagi 5
  const baki5 = jumlah % 5 || 5;
  const info5 = JODOH_MOD_5[baki5];

  // 6. Jumlah neptu bahagi 8
  const baki8 = jumlah % 8 || 8;
  const info8 = JODOH_MOD_8_MAP[baki8];

  // 7. Jumlah neptu bahagi 10 / 7 (Betaljemur No. 22)
  const rawMod10 = jumlah % 10 || 10;
  const idx7From10 = rawMod10 > 7 ? rawMod10 % 7 || 7 : rawMod10;
  const info7From10 = JODOH_PANCASUDHA_7[idx7From10];

  // Rujukan silang: Petungan Pitu / Pancasudha terus (Jumlah % 7 || 7)
  const bakiPitu = jumlah % 7 || 7;
  const infoPitu = JODOH_PANCASUDHA_7[bakiPitu];

  const kaedah: JodohMethodResult[] = [
    {
      id: 'mod9',
      tajuk: '1. Neptu Masing-Masing Bahagi 9 (Betaljemur No. 15)',
      rumus: `${w1.neptuJumlah} % 9 = ${baki9A} & ${w2.neptuJumlah} % 9 = ${baki9B}`,
      bakiLabel: `Pasangan ${min9} & ${max9}`,
      kategori: info9.kategori,
      huraian: info9.huraian,
      bintang: info9.bintang,
    },
    {
      id: 'hari',
      tajuk: '2. Berdasarkan Hari Lahir (Betaljemur No. 17)',
      rumus: `${w1.hari} + ${w2.hari}`,
      bakiLabel: `${w1.hari} & ${w2.hari}`,
      kategori: infoHari.kategori,
      huraian: infoHari.huraian,
      bintang: infoHari.bintang,
    },
    {
      id: 'pasaran',
      tajuk: '3. Berdasarkan Pasaran Lahir',
      rumus: `${w1.pasaran} + ${w2.pasaran}`,
      bakiLabel: `${w1.pasaran} & ${w2.pasaran}`,
      kategori: infoPasaran.kategori,
      huraian: infoPasaran.huraian,
      bintang: infoPasaran.bintang,
    },
    {
      id: 'mod4',
      tajuk: '4. Jumlah Neptu Bahagi 4 (Betaljemur No. 16)',
      rumus: `${jumlah} % 4`,
      bakiLabel: `Baki ${baki4}`,
      kategori: info4.kategori,
      huraian: info4.huraian,
      bintang: info4.bintang,
    },
    {
      id: 'mod5',
      tajuk: '5. Jumlah Neptu Bahagi 5 (Rezeki & Nasib)',
      rumus: `${jumlah} % 5`,
      bakiLabel: `Baki ${baki5}`,
      kategori: info5.kategori,
      huraian: info5.huraian,
      bintang: info5.bintang,
    },
    {
      id: 'mod8',
      tajuk: '6. Jumlah Neptu Bahagi 8 (Dinamik Rumah Tangga)',
      rumus: `${jumlah} % 8`,
      bakiLabel: `Baki ${baki8}`,
      kategori: info8.kategori,
      huraian: info8.huraian,
      bintang: info8.bintang,
    },
    {
      id: 'mod10_7',
      tajuk: '7. Jumlah Neptu Bahagi 10 / 7 (Betaljemur No. 22)',
      rumus: rawMod10 > 7 ? `${jumlah} % 10 = ${rawMod10} → mod 7` : `${jumlah} % 10`,
      bakiLabel: rawMod10 > 7 ? `Baki ${rawMod10} → ${idx7From10}` : `Baki ${idx7From10}`,
      kategori: info7From10.kategori,
      huraian: info7From10.huraian,
      bintang: info7From10.bintang,
    },
  ];

  const petunganPitu: JodohMethodResult = {
    id: 'petungan_pitu',
    tajuk: 'Petungan Pitu / Pancasudha (Rujukan Silang)',
    rumus: `${jumlah} % 7`,
    bakiLabel: `Baki ${bakiPitu}`,
    kategori: infoPitu.kategori,
    huraian: infoPitu.huraian,
    bintang: infoPitu.bintang,
  };

  const jumlahBintang = kaedah.reduce((acc, item) => acc + item.bintang, 0);
  const skorPurata = Math.round((jumlahBintang / kaedah.length) * 10) / 10;

  const ringkasanKeseluruhan =
    skorPurata >= 4.0
      ? 'Gabungan weton ini mencatatkan petungan yang sangat baik dan harmoni dalam tradisi Kitab Primbon Betaljemur Adammakna. Kekalkan adab, kesyukuran dan komunikasi terbuka.'
      : skorPurata >= 3.0
        ? 'Pasangan ini mempunyai gabungan petungan yang seimbang antara kekuatan rezeki dengan beberapa ruang penyesuaian. Sikap bertolak ansur dan kejujuran menjadi kunci keteguhan.'
        : 'Terdapat beberapa peringatan tradisional dalam gabungan petungan ini. Jadikan ia panduan berhati-hati untuk memperkukuh kesabaran, kepercayaan, pengurusan kewangan dan doa bersama.';

  // 14 fasa usia perkahwinan (0–70 tahun, sela 5 tahun) menggunakan 5 kategori tepat sahaja
  // Dinamik mengikut jumlah neptu pasangan: (jumlah + i - 1) % 5 -> 0:Sri, 1:Lungguh, 2:Gedong, 3:Petek, 4:Pati
  const usiaPerkahwinan: UsiaPerkahwinanPhase[] = Array.from({ length: 14 }, (_, i) => {
    const mula = i * 5;
    const tamat = mula + 5;
    const idx = (((jumlah + i - 1) % 5) + 5) % 5;
    const item = USIA_5_CATEGORIES[idx];
    return {
      mula,
      tamat,
      julat: `${mula}–${tamat} Thn`,
      kategori: item.kategori,
      warna: item.warna,
      huraian: item.huraian,
    };
  });

  return {
    w1,
    w2,
    jumlah,
    kaedah,
    petunganPitu,
    skorPurata,
    ringkasanKeseluruhan,
    usiaPerkahwinan,
  };
}

export function evaluateHariBaik(isoDate: string) {
  const weton = getWeton(isoDate);
  if (!weton) return null;
  const n = weton.neptuJumlah;

  const pindahRumah = [10, 12, 14, 16].includes(n)
    ? { sesuai: true, catatan: 'Neptu seimbang — baik untuk berpindah dan memulakan suasana baharu.' }
    : { sesuai: false, catatan: 'Boleh dipertimbangkan dengan doa kesyukuran, atau semak hari berneptu 10, 12, 14 atau 16.' };

  const berniaga = [11, 13, 14, 15, 16, 17].includes(n)
    ? { sesuai: true, catatan: 'Serasi dalam tradisi Primbon untuk kelancaran urusan perniagaan dan rundingan.' }
    : { sesuai: false, catatan: 'Disaran membuat perancangan lebih teliti atau pilih hari berneptu 11, 13, 14, 15, 16 atau 17.' };

  const majlisAkad = [12, 14, 16, 18].includes(n)
    ? { sesuai: true, catatan: 'Melambangkan kemantapan dan keharmonian dalam tradisi majlis akad.' }
    : { sesuai: false, catatan: 'Utamakan kesepakatan keluarga; hari berneptu 12, 14, 16 atau 18 sering digemari.' };

  return {
    weton,
    pindahRumah,
    berniaga,
    majlisAkad,
  };
}

export { primbonData };
