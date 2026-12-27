/**
 * Data tambahan Kitab Pati Rahsia (Haji Nik Mahmud bin Ismail, 1363H/1946M;
 * Edisi Asal Al-Muallij Mustaqim ibnu Muhammad Najib, 2012) untuk modul:
 * 1. Ramalan Tahun Duniawi (Al-Hakim Danial, ms. 138–140)
 * 2. Hari Bercahaya, Berkelam, Saasah & Batil (12 Bulan Hijrah, ms. 127–128)
 * 3. Doa & Amalan Harian/Khas (teks Arab disemak terus daripada naskhah PDF)
 * 4. Rujukan Perubatan & Pantang Larang Tradisional beserta penafian wajib
 */

export interface WorldlyYearForecastEntry {
  dayIndex: number; // 0 = Ahad ... 6 = Sabtu (JS Date.getDay())
  hari: string;
  bintang: string;
  buruj: string;
  ringkasan: string;
  kepimpinan: string;
  ekonomi: string;
  cuaca_tanaman: string;
  kesejahteraan: string;
  nota_rujukan: string;
}

export interface ZuhalElementNote {
  unsur: 'Air' | 'Angin' | 'Api' | 'Tanah';
  huraian: string;
}

export interface DaySegment {
  mula: number;
  tamat: number;
  status: 'bercahaya' | 'kelam' | 'saasah' | 'batil';
}

export interface HijriMonthDaysEntry {
  id: string;
  bulan: string;
  jumlahCetak: string;
  perluSemakan?: boolean;
  notaSemakan?: string;
  segmen: DaySegment[];
}

export interface VerifiedPrayerEntry {
  id: string;
  tajuk: string;
  kategori: 'Harian' | 'Khas' | 'Tarikh' | 'Bulan' | 'Tahun' | 'Hari';
  rujukanHalaman: string;
  bilangan: string;
  teksArab: string;
  terjemahan: string;
  panduan: string;
  notaSemakan?: string;
}

export interface TraditionalRemedyEntry {
  id: string;
  tajuk: string;
  kategori: 'Tarikh' | 'Bulan' | 'Tahun' | 'Hari';
  rujukanHalaman: string;
  ringkasan: string;
  pantang: string[];
  perluSemakan?: boolean;
  notaSemakan?: string;
}

export const PENAFIAN_KITAB = {
  hadisDanAqidah:
    'Peringatan Penerjemah (ms. 11–12): Al-Muallij Mustaqim ibnu Muhammad Najib menyatakan bahawa di dalam Kitab Pati Rahsia terdapat hadis daif dan maudhu (palsu) serta amalan tradisional lama. Ia tidak boleh dijadikan hujah hukum syarak atau aqidah. Semua kandungan ini disediakan semata-mata sebagai rujukan sejarah, kesedaran ilmu, dan khazanah budaya Melayu—bukan pengganti bimbingan ulama muktabar.',
  perubatanModen:
    'Penafian Perubatan: Segala petua perubatan tradisional seperti madu, air mawar, za‘faran, garam putih, berbekam (hijamah), dan lain-lain dipaparkan semata-mata sebagai rekod sejarah kitab. Ia BUKAN nasihat perubatan dan tidak menggantikan rawatan atau diagnosis doktor bertauliah.',
  ramalanDuniawi:
    'Penafian Ramalan Tahun: Kaedah Al-Hakim Danial (ms. 138–140) ialah ramalan umum duniawi (cuaca, tanaman, ekonomi, dan kepimpinan) mengikut tradisi klasik—bukan ramalan peribadi dan bukan kepastian masa depan.',
};

export const WORLDLY_YEAR_FORECASTS: WorldlyYearForecastEntry[] = [
  {
    dayIndex: 0,
    hari: 'Ahad',
    bintang: 'Matahari (dengan bintang Musytari)',
    buruj: 'Al-Qus',
    ringkasan:
      'Tahun yang mencabar dari segi pentadbiran dan cuaca, namun tanaman sayuran serta perdagangan masih berpeluang berkembang maju.',
    kepimpinan:
      'Naskhah mencatat kecenderungan kezaliman atau ketegasan pemerintah dan pembesar, tetapi pemerintah tetap memperoleh kemenangan.',
    ekonomi:
      'Buah-buahan murah dan perniagaan bertambah maju; sebahagian penduduk berpindah tempat mencari kesenangan dan rezeki.',
    cuaca_tanaman:
      'Berlaku kemarau setempat, panas yang lambat lembap, serta musim sejuk yang kering dan berangin. Tumbuh-tumbuhan dan sayur tetap subur dan berkat.',
    kesejahteraan:
      'Diingatkan berwaspada terhadap penyakit dan kematian setempat.',
    nota_rujukan: 'Sumber: Kaedah Al-Hakim Danial, ms. 138.',
  },
  {
    dayIndex: 1,
    hari: 'Isnin',
    bintang: 'Bulan',
    buruj: 'Al-Sarthon',
    ringkasan:
      'Tahun yang cenderung kepada keadilan dan kesuburan bumi, dengan turun naik harga makanan asas pada pertengahan tahun.',
    kepimpinan:
      'Menunjukkan keadilan pemerintah dan kesejahteraan kebanyakan rakyat.',
    ekonomi:
      'Padi, beras, dan jagung cenderung murah di pasar, namun mahal pada tempoh bersamaan Al-Jadi hingga Al-Thur. Minyak dan pakaian mahal sekitar lima bulan; ternakan seperti lembu dan kerbau membiak.',
    cuaca_tanaman:
      'Bumi subur dengan tumbuh-tumbuhan; musim sejuk berudara lembut manakala musim panas agak keras.',
    kesejahteraan:
      'Perlu berwaspada terhadap risiko perkelahian dan wabak ketika musim panas.',
    nota_rujukan: 'Sumber: Kaedah Al-Hakim Danial, ms. 138.',
  },
  {
    dayIndex: 2,
    hari: 'Selasa',
    bintang: 'Marikh',
    buruj: 'Al-Aqrob',
    ringkasan:
      'Tahun penuh ujian berat menurut tradisi kitab—perlu berhati-hati dalam kewangan, perjalanan, dan ketenangan awam.',
    kepimpinan:
      'Banyak ujian atau kematian dalam kalangan pembesar, pemerintah, dan ulama serta pertelingkahan sesama pemimpin.',
    ekonomi:
      'Harga barang cenderung mahal; peningkatan risiko samun/perompak, gangguan pelayaran, dan perjalanan darat yang terputus.',
    cuaca_tanaman:
      'Cuaca ekstrem: musim sejuk amat sejuk, musim panas sangat panas sehingga menjejaskan tanaman.',
    kesejahteraan:
      'Tahun yang digambarkan mempunyai kesukaran, kepayahan, dan kepicikan alam.',
    nota_rujukan: 'Sumber: Kaedah Al-Hakim Danial, ms. 138–139.',
  },
  {
    dayIndex: 3,
    hari: 'Rabu',
    bintang: 'Utarid',
    buruj: 'Al-Sanabilah',
    ringkasan:
      'Tahun ilmuwan dan keadilan pentadbiran, namun memerlukan kawalan terhadap fitnah, kecurian, dan turun naik air.',
    kepimpinan:
      'Menunjukkan keadilan pemerintah; tokoh ilmu, ulama, kadi, guru, dan penulis dimuliakan serta memperoleh kedudukan.',
    ekonomi:
      'Beras murah pada tempoh Al-Mizan, naik ketika Al-Aqrob, dan murah kembali pada penghujung tahun. Untung niaga sederhana; buah-buahan, ikan, dan hasil buruan banyak.',
    cuaca_tanaman:
      'Udara sejuk; air sungai pasang pada awalnya lalu berkurangan bersama perigi di akhir tahun. Kitab turut mencatat risiko gempa bumi.',
    kesejahteraan:
      'Perlu berwaspada terhadap kecurian, fitnah, permusuhan, dan kesihatan kanak-kanak.',
    nota_rujukan: 'Sumber: Kaedah Al-Hakim Danial, ms. 139.',
  },
  {
    dayIndex: 4,
    hari: 'Khamis',
    bintang: 'Musytari',
    buruj: 'Al-Qus',
    ringkasan:
      'Tahun yang banyak berkat, aman sentosa, dan subur (nota: 1 Januari 2026 jatuh pada hari Khamis).',
    kepimpinan:
      'Kerajaan cenderung adil dan soleh; ulama, kadi, guru, dan ahli agama dimuliakan (dengan catatan ujian kematian pembesar).',
    ekonomi:
      'Harga makanan asas stabil kecuali sedikit kenaikan pada lembu/kerbau, minyak, dan pakaian; daging dan minyak cenderung murah serta banyak hasil perburuan laut dan darat.',
    cuaca_tanaman:
      'Air sungai pasang, angin kuat (deras), serta tanaman dan tumbuh-tumbuhan subur lagi banyak.',
    kesejahteraan:
      'Kejahatan berkurangan, semangat tolong-menolong dan belas kasihan kepada fakir miskin meningkat; tahun yang diberkati pada alam.',
    nota_rujukan: 'Sumber: Kaedah Al-Hakim Danial, ms. 139.',
  },
  {
    dayIndex: 5,
    hari: 'Jumaat',
    bintang: 'Zuharah',
    buruj: 'Al-Mizan',
    ringkasan:
      'Tahun yang berubah-ubah antara kesenangan sekitar tujuh bulan dan ujian kepimpinan serta akhlak (nota: 1 Januari 2027 jatuh pada hari Jumaat).',
    kepimpinan:
      'Berlaku perubahan pemerintah, perbalahan dalam kalangan pengikut kepimpinan, dan ketegangan dalam pertahanan.',
    ekonomi:
      'Peniaga dan tukang memperoleh keuntungan; padi dan beras murah dari tempoh Al-Mizan hingga Al-Jadi lalu naik semula.',
    cuaca_tanaman:
      'Air sungai surut sedikit; tanaman dan tumbuh-tumbuhan berisiko terjejas pada penghujung tahun.',
    kesejahteraan:
      'Ujian akhlak, risiko kebakaran, dan gangguan musafir di awal tempoh; kemudian bertukar kepada kesenangan dan keberkatan kira-kira tujuh bulan sebelum ujian di akhir tahun.',
    nota_rujukan: 'Sumber: Kaedah Al-Hakim Danial, ms. 139–140.',
  },
  {
    dayIndex: 6,
    hari: 'Sabtu',
    bintang: 'Zuhal',
    buruj: 'Al-Jadi',
    ringkasan:
      'Tahun Zuhal yang menuntut kesabaran tinggi dalam ekonomi, tadbir urus, dan penjagaan kesihatan awam.',
    kepimpinan:
      'Ujian kestabilan kepimpinan; kitab mengingatkan tentang keadaan di mana hukum kadi dan ilmu kurang dihiraukan.',
    ekonomi:
      'Kerugian bagi sebahagian peniaga, beban cukai, dan pertukangan yang perlahan serta gangguan perjalanan.',
    cuaca_tanaman:
      'Risiko kemarau, kelaparan, dan wabak menurut sifat Zuhal (lihat pengimbangan unsur Zuhal di bawah).',
    kesejahteraan:
      'Ujian kesihatan warga tua dan kanak-kanak serta perselisihan sesama masyarakat; perlu mengutamakan keadilan dan kecekalan.',
    nota_rujukan: 'Sumber: Kaedah Al-Hakim Danial, ms. 140.',
  },
];

export const ZUHAL_ELEMENT_BALANCE: ZuhalElementNote[] = [
  {
    unsur: 'Air',
    huraian:
      'Jika Zuhal berada pada buruj air: hujan lebat (bah besar/taufan), diikuti kemakmuran dalam negeri.',
  },
  {
    unsur: 'Angin',
    huraian:
      'Jika Zuhal berada pada buruj angin: harga barang cenderung mahal dan sederhana.',
  },
  {
    unsur: 'Api',
    huraian:
      'Jika Zuhal berada pada buruj api: kemarau (hujan sedikit), peningkatan penyakit, dan ujian kejahatan.',
  },
  {
    unsur: 'Tanah',
    huraian:
      'Jika Zuhal berada pada buruj tanah: angin panas, ujian kesukaran, dan banyak kematian menurut catatan tradisi.',
  },
];

/**
 * Jadual Hari Bercahaya, Berkelam, Saasah & Batil (12 Bulan Hijrah) — ms. 127–128.
 * Percanggahan cetakan jumlah hari ditandakan jelas dengan `[perlu semakan manual]`.
 */
export const HIJRI_MONTH_DAYS: HijriMonthDaysEntry[] = [
  {
    id: 'muharam',
    bulan: 'Muharam',
    jumlahCetak: '30 Muharam',
    segmen: [
      { mula: 1, tamat: 5, status: 'bercahaya' },
      { mula: 6, tamat: 10, status: 'kelam' },
      { mula: 11, tamat: 18, status: 'bercahaya' },
      { mula: 19, tamat: 21, status: 'saasah' },
      { mula: 22, tamat: 27, status: 'bercahaya' },
      { mula: 28, tamat: 30, status: 'batil' },
    ],
  },
  {
    id: 'safar',
    bulan: 'Safar',
    jumlahCetak: '29 Safar',
    perluSemakan: true,
    notaSemakan: 'Cetakan ms. 128 mencatat jumlah 29 hari tetapi segmen berjumlah 30 hari [perlu semakan manual].',
    segmen: [
      { mula: 1, tamat: 3, status: 'kelam' },
      { mula: 4, tamat: 8, status: 'bercahaya' },
      { mula: 9, tamat: 14, status: 'batil' },
      { mula: 15, tamat: 20, status: 'bercahaya' },
      { mula: 21, tamat: 22, status: 'saasah' },
      { mula: 23, tamat: 27, status: 'batil' },
      { mula: 28, tamat: 30, status: 'kelam' },
    ],
  },
  {
    id: 'rabiulawal',
    bulan: 'Rabiulawal',
    jumlahCetak: '30 Rabiulawal',
    segmen: [
      { mula: 1, tamat: 9, status: 'bercahaya' },
      { mula: 10, tamat: 12, status: 'kelam' },
      { mula: 13, tamat: 19, status: 'bercahaya' },
      { mula: 20, tamat: 23, status: 'saasah' },
      { mula: 24, tamat: 30, status: 'bercahaya' },
    ],
  },
  {
    id: 'rabiulakhir',
    bulan: 'Rabiulakhir',
    jumlahCetak: '20 Rabiulakhir (salah cetak)',
    perluSemakan: true,
    notaSemakan: 'Cetakan ms. 128 tertulis "(20 Rabiulakhir)" sedangkan segmen berjumlah 30 hari [perlu semakan manual].',
    segmen: [
      { mula: 1, tamat: 7, status: 'kelam' },
      { mula: 8, tamat: 10, status: 'bercahaya' },
      { mula: 11, tamat: 15, status: 'saasah' },
      { mula: 16, tamat: 19, status: 'bercahaya' },
      { mula: 20, tamat: 24, status: 'batil' },
      { mula: 25, tamat: 29, status: 'bercahaya' },
      { mula: 30, tamat: 30, status: 'batil' },
    ],
  },
  {
    id: 'jamadilawal',
    bulan: 'Jamadilawal',
    jumlahCetak: '30 Jamadilawal',
    perluSemakan: true,
    notaSemakan: 'Segmen akhir cetakan ms. 128 menyebut "5 bercahaya" (jumlah 34 hari). Dipaparkan sehingga hari ke-30 sahaja [perlu semakan manual].',
    segmen: [
      { mula: 1, tamat: 4, status: 'saasah' },
      { mula: 5, tamat: 8, status: 'batil' },
      { mula: 9, tamat: 13, status: 'bercahaya' },
      { mula: 14, tamat: 17, status: 'kelam' },
      { mula: 18, tamat: 25, status: 'bercahaya' },
      { mula: 26, tamat: 29, status: 'batil' },
      { mula: 30, tamat: 30, status: 'bercahaya' },
    ],
  },
  {
    id: 'jamadilakhir',
    bulan: 'Jamadilakhir',
    jumlahCetak: '29 Jamadilakhir',
    perluSemakan: true,
    notaSemakan: 'Cetakan ms. 128 mencatat 29 hari tetapi segmen berjumlah 30 hari [perlu semakan manual].',
    segmen: [
      { mula: 1, tamat: 6, status: 'kelam' },
      { mula: 7, tamat: 12, status: 'bercahaya' },
      { mula: 13, tamat: 18, status: 'kelam' },
      { mula: 19, tamat: 24, status: 'bercahaya' },
      { mula: 25, tamat: 28, status: 'batil' },
      { mula: 29, tamat: 30, status: 'kelam' },
    ],
  },
  {
    id: 'rejab',
    bulan: 'Rejab',
    jumlahCetak: '30 Rejab',
    segmen: [
      { mula: 1, tamat: 3, status: 'kelam' },
      { mula: 4, tamat: 8, status: 'bercahaya' },
      { mula: 9, tamat: 16, status: 'kelam' },
      { mula: 17, tamat: 20, status: 'bercahaya' },
      { mula: 21, tamat: 24, status: 'batil' },
      { mula: 25, tamat: 29, status: 'bercahaya' },
      { mula: 30, tamat: 30, status: 'batil' },
    ],
  },
  {
    id: 'syaaban',
    bulan: 'Syaaban',
    jumlahCetak: '29 Syaaban',
    perluSemakan: true,
    notaSemakan: 'Cetakan ms. 128 mencatat 29 hari tetapi segmen berjumlah 30 hari [perlu semakan manual].',
    segmen: [
      { mula: 1, tamat: 3, status: 'kelam' },
      { mula: 4, tamat: 7, status: 'bercahaya' },
      { mula: 8, tamat: 12, status: 'kelam' },
      { mula: 13, tamat: 20, status: 'bercahaya' },
      { mula: 21, tamat: 25, status: 'batil' },
      { mula: 26, tamat: 28, status: 'bercahaya' },
      { mula: 29, tamat: 30, status: 'batil' },
    ],
  },
  {
    id: 'ramadan',
    bulan: 'Ramadan',
    jumlahCetak: '30 Ramadan',
    segmen: [
      { mula: 1, tamat: 7, status: 'bercahaya' },
      { mula: 8, tamat: 10, status: 'kelam' },
      { mula: 11, tamat: 15, status: 'bercahaya' },
      { mula: 16, tamat: 17, status: 'batil' },
      { mula: 18, tamat: 23, status: 'bercahaya' },
      { mula: 24, tamat: 28, status: 'kelam' },
      { mula: 29, tamat: 30, status: 'batil' },
    ],
  },
  {
    id: 'syawal',
    bulan: 'Syawal',
    jumlahCetak: '29 Syawal',
    perluSemakan: true,
    notaSemakan: 'Cetakan ms. 128 mencatat 29 hari tetapi segmen berjumlah 30 hari [perlu semakan manual].',
    segmen: [
      { mula: 1, tamat: 12, status: 'bercahaya' },
      { mula: 13, tamat: 14, status: 'kelam' },
      { mula: 15, tamat: 18, status: 'batil' },
      { mula: 19, tamat: 20, status: 'saasah' },
      { mula: 21, tamat: 28, status: 'bercahaya' },
      { mula: 29, tamat: 30, status: 'batil' },
    ],
  },
  {
    id: 'zulkaedah',
    bulan: 'Zulkaedah',
    jumlahCetak: '30 Zulkaedah',
    segmen: [
      { mula: 1, tamat: 10, status: 'kelam' },
      { mula: 11, tamat: 16, status: 'saasah' },
      { mula: 17, tamat: 21, status: 'batil' },
      { mula: 22, tamat: 30, status: 'bercahaya' },
    ],
  },
  {
    id: 'zulhijah',
    bulan: 'Zulhijah',
    jumlahCetak: '29 Zulhijah',
    perluSemakan: true,
    notaSemakan: 'Cetakan ms. 128 mencatat 29 hari tetapi segmen berjumlah 30 hari [perlu semakan manual].',
    segmen: [
      { mula: 1, tamat: 6, status: 'kelam' },
      { mula: 7, tamat: 9, status: 'bercahaya' },
      { mula: 10, tamat: 11, status: 'batil' },
      { mula: 12, tamat: 17, status: 'bercahaya' },
      { mula: 18, tamat: 21, status: 'saasah' },
      { mula: 22, tamat: 26, status: 'batil' },
      { mula: 27, tamat: 30, status: 'kelam' },
    ],
  },
];

/**
 * Koleksi doa dengan teks Arab asal yang disemak terus daripada PDF Kitab Pati Rahsia.
 */
export const VERIFIED_PRAYERS: VerifiedPrayerEntry[] = [
  {
    id: 'doa-keampunan',
    tajuk: 'Doa Keampunan (Adab Berdoa)',
    kategori: 'Harian',
    rujukanHalaman: 'ms. 37–38',
    bilangan: 'Dibaca dalam adab berdoa selepas memuji Allah dan berselawat',
    teksArab:
      'اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ، وَارْحَمْنِي إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ',
    terjemahan:
      'Ya Allah, sesungguhnya aku telah banyak menzalimi diriku sendiri, dan tiada siapa yang mengampuni dosa melainkan Engkau. Maka ampunilah aku dengan keampunan dari sisi-Mu dan rahmatilah aku. Sesungguhnya Engkau Maha Pengampun lagi Maha Mengasihani.',
    panduan: 'Amalkan dengan hati yang rendah diri, bertaubat dari maksiat, dan menjauhi sumber yang haram (syarat berdoa ms. 37).',
  },
  {
    id: 'doa-istikharah',
    tajuk: 'Doa Solat Sunat Istikharah',
    kategori: 'Tarikh',
    rujukanHalaman: 'ms. 38–39',
    bilangan: 'Selepas solat sunat Istikharah 2 rakaat',
    teksArab:
      'اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ ، وَتَعْلَمُ وَلَا أَعْلَمُ ، وَأَنْتَ عَلَّامُ الْغُيُوبِ ، اللَّهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ … خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي وَعَاجِلِ أَمْرِي وَآجِلِهِ ، فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي ثُمَّ بَارِكْ لِي فِيهِ ، وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي وَعَاجِلِ أَمْرِي وَآجِلِهِ فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ وَاقْدُرْ لِي الْخَيْرَ حَيْثُ كَانَ ثُمَّ أَرْضِنِي بِهِ',
    terjemahan:
      'Ya Allah, aku memohon pilihan menurut ilmu-Mu dan memohon ketetapan dengan kekuasaan-Mu serta memohon kurnia-Mu yang agung. Sesungguhnya Engkau berkuasa sedang aku tidak berkuasa, Engkau mengetahui sedang aku tidak mengetahui, dan Engkau Maha Mengetahui perkara ghaib. Ya Allah, jika Engkau mengetahui urusan ini baik bagiku pada agama, kehidupan, serta kesudahannya di dunia dan akhirat, maka takdirkanlah ia untukku, mudahkanlah, dan berkatilah ia. Jika ia buruk bagiku, maka jauhkanlah ia daripadaku dan jauhkanlah aku daripadanya, serta takdirkanlah kebaikan untukku di mana sahaja ia berada, lalu redakanlah hatiku dengannya.',
    panduan: 'Sesuai diamalkan sebelum membuat keputusan besar seperti tarikh perkahwinan, kerjaya, atau perniagaan.',
  },
  {
    id: 'doa-pagi-petang-5',
    tajuk: 'Doa Perlindungan 5 Kalimah (Pagi & Petang)',
    kategori: 'Hari',
    rujukanHalaman: 'ms. 94',
    bilangan: '3 kali setiap pagi dan petang',
    teksArab:
      'بِسْمِ اللَّهِ مَا شَاءَ اللَّهُ لَا يَسُوقُ الْخَيْرَ إِلَّا اللَّهُ، بِسْمِ اللَّهِ مَا شَاءَ اللَّهُ لَا يَصْرِفُ السُّوءَ إِلَّا اللَّهُ، بِسْمِ اللَّهِ مَا شَاءَ اللَّهُ مَا كَانَ مِنْ نِعْمَةٍ فَمِنَ اللَّهِ، بِسْمِ اللَّهِ مَا شَاءَ اللَّهُ لَا يَأْتِي بِالْحَسَناتِ إِلَّا اللَّهُ، بِسْمِ اللَّهِ مَا شَاءَ اللَّهُ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    terjemahan:
      'Dengan nama Allah, apa yang dikehendaki Allah (akan berlaku); tiada yang mendatangkan kebaikan melainkan Allah. Dengan nama Allah, apa yang dikehendaki Allah; tiada yang menolak keburukan melainkan Allah. Dengan nama Allah, apa yang dikehendaki Allah; segala nikmat adalah daripada Allah. Dengan nama Allah, apa yang dikehendaki Allah; tiada yang mendatangkan kebajikan melainkan Allah. Dengan nama Allah, apa yang dikehendaki Allah; tiada daya dan kekuatan melainkan dengan Allah.',
    panduan: 'Disebut di dalam kitab sebagai amalan perlindungan harian daripada bala dan kezaliman.',
  },
  {
    id: 'doa-pelindung-pagi-petang',
    tajuk: 'Doa Mengelak Mudarat (Bismillahi La Yadhurru)',
    kategori: 'Hari',
    rujukanHalaman: 'ms. 59',
    bilangan: '3 kali pagi dan 3 kali petang',
    teksArab:
      'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    terjemahan:
      'Dengan nama Allah yang tidak memberi mudarat bersama nama-Nya sesuatu pun di bumi mahupun di langit, dan Dialah Yang Maha Mendengar lagi Maha Mengetahui.',
    panduan: 'Amalan perlindungan yang mudah diamalkan setiap hari sebelum memulakan perjalanan atau urusan.',
  },
  {
    id: 'doa-hutang',
    tajuk: 'Doa Kelapangan Rezeki & Bebas Hutang',
    kategori: 'Bulan',
    rujukanHalaman: 'ms. 90',
    bilangan: 'Diamalkan secara istiqamah selepas solat atau pagi/petang',
    teksArab:
      'اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ',
    terjemahan:
      'Ya Allah, cukupkanlah aku dengan rezeki yang halal sehingga jauh daripada yang haram, dan kayakanlah aku dengan kurnia-Mu sehingga tidak bergantung kepada selain-Mu.',
    panduan: 'Digabungkan dengan usaha ikhtiar yang tekun dan perancangan kewangan berhemah.',
  },
  {
    id: 'doa-ziarah-sakit',
    tajuk: 'Doa Menziarahi Orang Sakit',
    kategori: 'Khas',
    rujukanHalaman: 'ms. 94',
    bilangan: '7 kali ketika menziarahi orang sakit',
    teksArab:
      'أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يُشْفِيَكَ',
    terjemahan:
      'Aku memohon kepada Allah Yang Maha Agung, Tuhan pemilik Arasy yang agung, agar menyembuhkanmu.',
    panduan: 'Rujukan doa kesembuhan yang dibaca sebagai sokongan rohani di samping rawatan perubatan moden.',
  },
  {
    id: 'doa-tempat-sakit',
    tajuk: 'Doa Meletakkan Tangan di Tempat Sakit',
    kategori: 'Khas',
    rujukanHalaman: 'ms. 18',
    bilangan: '7 kali bersama bacaan Al-Fatihah menurut kitab',
    teksArab:
      'اللَّهُمَّ أَذْهِبْ عَنِّي سُوءَ مَا أَجِدُ وَفُحْشَهُ بِدَعْوَةِ نَبِيِّكَ مُحَمَّدٍ الْمُبَارَكِ الْمَكِينِ الْأَمِينِ عِنْدَكَ',
    terjemahan:
      'Ya Allah, hilangkanlah daripadaku keburukan dan kesakitan yang aku rasai ini dengan berkat doa Nabi-Mu Muhammad yang diberkati, berkedudukan mulia, lagi dipercayai di sisi-Mu.',
    panduan: 'Bukan pengganti pemeriksaan doktor; dapatkan rawatan profesional bagi sebarang gejala kesihatan.',
  },
  {
    id: 'doa-at-taubah-128-129',
    tajuk: 'Dua Ayat Akhir Surah At-Taubah (128–129)',
    kategori: 'Harian',
    rujukanHalaman: 'ms. 48',
    bilangan: '7 kali selepas setiap solat fardu',
    teksArab:
      'لَقَدْ جَاءَكُمْ رَسُولٌ مِنْ أَنْفُسِكُمْ عَزِيزٌ عَلَيْهِ مَا عَنِتُّمْ حَرِيصٌ عَلَيْكُمْ بِالْمُؤْمِنِينَ رَءُوفٌ رَحِيمٌ فَإِنْ تَوَلَّوْا فَقُلْ حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ',
    terjemahan:
      'Sesungguhnya telah datang kepada kamu seorang Rasul daripada golongan kamu sendiri; berat terasa olehnya penderitaan kamu, sangat menginginkan kebaikan bagi kamu, amat belas kasihan lagi penyayang terhadap orang-orang mukmin. Jika mereka berpaling, maka katakanlah: Cukuplah Allah bagiku; tiada Tuhan selain Dia. Kepada-Nya aku bertawakal, dan Dialah Tuhan pemilik Arasy yang agung.',
    panduan: 'Dianjurkan sebagai wirid ketenangan hati dan tawakal.',
  },
  {
    id: 'doa-selawat-kamilah',
    tajuk: 'Selawat Kamilah (Nariyah)',
    kategori: 'Bulan',
    rujukanHalaman: 'ms. 50',
    bilangan: '10/41 kali sebagai wirid mengikut kemampuan (nota asal kitab menyebut bilangan lebih besar)',
    teksArab:
      'اللَّهُمَّ صَلِّ صَلَاةً كَامِلَةً، وَسَلِّمْ سَلَامًا تَامًّا عَلَى سَيِّدِنَا مُحَمَّدٍ الَّذِي تَنْحَلُّ بِهِ الْعُقَدُ، وَتَنْفَرِجُ بِهِ الْكُرَبُ، وَتُقْضَى بِهِ الْحَوَائِجُ، وَتُنَالُ بِهِ الرَّغَائِبُ، وَحُسْنُ الْخَوَاتِمِ، وَيُسْتَسْقَى الْغَمَامُ بِوَجْهِهِ الْكَرِيمِ، وَعَلَى آلِهِ وَصَحْبِهِ فِي كُلِّ لَمْحَةٍ وَنَفَسٍ بِعَدَدِ كُلِّ مَعْلُومٍ لَكَ',
    terjemahan:
      'Ya Allah, limpahkanlah selawat yang sempurna dan salam yang penuh ke atas penghulu kami Nabi Muhammad, yang dengan keberkatannya terurai segala simpulan, terlepas segala kesusahan, tertunai segala hajat, tercapai segala yang dihajati serta husnul khatimah, dan dicurahkan hujan dengan kemuliaan wajahnya; serta ke atas keluarga dan para sahabatnya pada setiap kelipan mata dan hembusan nafas sebanyak bilangan segala yang Engkau ketahui.',
    panduan: 'Nota: Sebahagian keterangan fadhilat berlebihan dalam kitab lama perlu disemak mengikut disiplin ilmu hadis (ms. 11–12).',
  },
  {
    id: 'doa-takut-huru-hara',
    tajuk: 'Zikir Ketika Takut atau Huru-Hara',
    kategori: 'Tahun',
    rujukanHalaman: 'ms. 95',
    bilangan: 'Dibaca pada bila-bila masa ketika cemas atau menghadapi ujian',
    teksArab: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ ، عَلَى اللَّهِ تَوَكَّلْتُ',
    terjemahan:
      'Cukuplah Allah bagi kami dan Dialah sebaik-baik tempat berserah diri. Kepada Allah aku bertawakal.',
    panduan: 'Amat sesuai diamalkan sebagai penenang diri ketika melalui fasa perubahan besar tahunan atau krisis.',
  },
];

/**
 * Rujukan perubatan & pantang larang tradisional daripada Kitab Pati Rahsia.
 * Semua rekod disusun mengikut Tarikh, Bulan, Tahun, atau Hari.
 */
export const TRADITIONAL_REMEDIES_AND_TABOOS: TraditionalRemedyEntry[] = [
  {
    id: 'pantang-harian-asas',
    tajuk: 'Adab & Pantang Larang Harian (Asas Ilmu Nafas & Berdoa)',
    kategori: 'Hari',
    rujukanHalaman: 'ms. 37, 61',
    ringkasan:
      'Penekanan utama kitab ialah menjaga kebersihan diri, menjauhi maksiat, dan memelihara lidah daripada berdusta serta makanan yang tidak halal.',
    pantang: [
      'Berhenti daripada melakukan maksiat dan menjauhi sumber makanan/minuman yang tidak halal.',
      'Memelihara lidah daripada percakapan dusta dan sia-sia.',
      'Berusaha bersungguh-sungguh seiring dengan doa—tidak bergantung pada angan-angan semata-mata.',
      'Menjaga wuduk dan kebersihan pakaian serta tempat ibadah.',
    ],
  },
  {
    id: 'pantang-makanan-riadah',
    tajuk: 'Pantang Makanan Berbau Kuat (Tradisi Riadah Lama)',
    kategori: 'Bulan',
    rujukanHalaman: 'ms. 106–108',
    ringkasan:
      'Dalam bab riadah tradisional tertentu (seperti 7–15 hari), kitab mencatatkan pantang terhadap makanan berbau kuat seperti bawang putih dan bawang merah serta memilih makanan sederhana.',
    pantang: [
      'Catatan sejarah: menghindari bawang putih, bawang merah, dan makanan berbau kuat ketika tempoh amalan tertentu.',
      'Nota kesihatan moden: jangan berpuasa melampau atau mengetepikan nutrisi tanpa nasihat pakar perubatan.',
    ],
    perluSemakan: true,
    notaSemakan:
      'Bab riadah/khalwat disertai amalan mistik lama yang tidak disarankan diamalkan tanpa guru bertauliah (ms. 12).',
  },
  {
    id: 'petua-perubatan-tradisional',
    tajuk: 'Rekod Bahan Tradisional (Madu, Air Mawar, Za‘faran & Garam)',
    kategori: 'Tarikh',
    rujukanHalaman: 'ms. 19, 31, 69',
    ringkasan:
      'Kitab mencatatkan penggunaan bahan semula jadi klasik seperti air bersih, madu, air mawar, za‘faran, dan garam putih sebagai ikhtiar tradisi (contohnya ms. 31 untuk kahak/balgham).',
    pantang: [
      'Gunakan sekadar rujukan sejarah dan jangan gantikan ubat preskripsi doktor.',
      'Hentikan serta-merta sebarang penggunaan bahan luaran/dalaman jika terdapat alahan.',
    ],
  },
  {
    id: 'petua-bekam-bintang-tujuh',
    tajuk: 'Waktu Tradisional Berbekam (Hijamah) — Ketika Bintang Tujuh',
    kategori: 'Hari',
    rujukanHalaman: 'ms. 129–134',
    ringkasan:
      'Dalam jadual Ketika Bintang Tujuh, kitab menyebut beberapa jam planet Marikh (cth: jam 12 tengah hari Ahad; jam 9 pagi & 4 petang Isnin) sebagai waktu tradisional berbekam.',
    pantang: [
      'Tunggu 12 minit semasa peralihan satu bintang ke satu bintang mengikut peringatan kitab (ms. 129).',
      'Jika ingin berbekam secara moden, wajib gunakan pusat rawatan berdaftar yang mensteril peralatan dan rujuk doktor jika menghidap penyakit kronik.',
    ],
  },
  {
    id: 'catatan-rajah-azimat-burung',
    tajuk: 'Rajah Azimat & Petua Haiwan Lama (Catatan Arkib)',
    kategori: 'Tahun',
    rujukanHalaman: 'ms. 181, 191, 197–199',
    ringkasan:
      'Naskhah asal memuatkan imej rajah azimat (ms. 181, 191) serta petua tradisional burung belatuk cerang (ms. 197–199) sebagai khazanah teks abad ke-20.',
    pantang: [
      'Rajah imbasan asal tidak dapat disalin semula dengan tepat tanpa risiko kesilapan huruf [perlu semakan manual].',
      'Tidak digalakkan memburu haiwan liar atau mengamalkan unsur khurafat; rujuk nota amaran penerjemah di ms. 12.',
    ],
    perluSemakan: true,
    notaSemakan:
      'Imej rajah azimat ms. 181/191 dan beberapa teks lama pada ms. 197–199 ditandakan [perlu semakan manual].',
  },
];
