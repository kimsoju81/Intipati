export type ElemenKey = 'Logam/Besi' | 'Air' | 'Api' | 'Kayu' | 'Tanah';

export interface AsasProfile {
  nombor: number;
  elemen: ElemenKey;
  lambang: string;
  rahsiaQuran: string;
  kataKunci: string;
  ringkasan: string;
  pro: string;
  kontra: string;
  huraian: string;
  selebriti: string;
  hobi: string;
  ideaSampingan: string[];
  kereta: {
    huraian: string;
    masalah: string;
    warnaSesuai: string[];
  };
  coverTelefon: string;
}

export interface Pola3Entry {
  kumpulan: string;
  kod: string[];
  tajuk: string;
  kategori: 'positif' | 'waspada' | 'campuran';
  huraian: string[];
}

export interface BayangEntry {
  asas: number;
  bayang: number;
  keterangan: string;
}

export interface TenagaTerpendamEntry {
  nombor: number;
  kelemahan: string[];
  pembaikan: string;
}

export interface KerjayaChoice {
  turutan: 'Pilihan Pertama' | 'Pilihan Kedua' | 'Pilihan Ketiga';
  elemen: string;
  pekerjaan: string[];
  perniagaan: string[];
}

export interface WarnaAuraEntry {
  label: string;
  elemen: ElemenKey;
  wow: string[];
  energi: string[];
  stabil: string[];
  lemah: string[];
}

export interface WarnaHarianEntry {
  hari: string;
  warna: string;
  swatch: string[];
  tema: string;
  psikologi: string;
  panduan: string;
}

export interface StatusWangEntry {
  angka: 3 | 6 | 9;
  tajuk: string;
  status: string;
  huraian: string;
  tahunan: string;
}

export interface KekuatanKewanganEntry {
  kumpulan: string;
  kod: string[];
  tafsiran: string;
  jenis: 'kukuh' | 'sederhana' | 'waspada';
}

export interface KitaranTahunanEntry {
  nombor: number;
  kataKunci: string;
  status: string;
  nasihat: string;
}

export interface RumahEntry {
  nombor: number;
  ringkas: string;
  huraian: string;
}

export const ELEMEN_BY_NUMBER: Record<number, ElemenKey> = {
  1: 'Logam/Besi',
  2: 'Air',
  3: 'Api',
  4: 'Kayu',
  5: 'Tanah',
  6: 'Logam/Besi',
  7: 'Air',
  8: 'Api',
  9: 'Kayu',
};

export const ASAS_DATA: Record<number, AsasProfile> = {
  1: {
    nombor: 1,
    elemen: 'Logam/Besi',
    lambang: 'Ketulenan / Pemimpin',
    rahsiaQuran: 'Lambang permulaan, tunggal dan kepimpinan (Khalifah).',
    kataKunci: 'Sendiri / Ketua / Pemimpin / Tulen',
    ringkasan: 'Kepimpinan, berdikari, sendirian, menarik pengkhianat, cemburu dan keras kepala.',
    pro: 'Mempunyai sifat seorang pemimpin dan daya tarikan yang tinggi. Memiliki kebijaksanaan, berupaya mengkaji serta menganalisis sesuatu perkara secara mendalam dan spesifik. Sukakan ilmu pengetahuan, kreatif, peka dan sangat teliti.',
    kontra: 'Cenderung mementingkan diri sendiri, kurang gemar dikritik dan sukar menerima pandangan atau komen orang lain. Boleh menjadi terlalu tegas sehingga kurang berdiplomasi.',
    huraian: 'Anda seorang pemimpin semula jadi yang berdikari, tegas dan bercita-cita tinggi. Anda sukakan kebebasan dan sangat bersungguh-sungguh apabila melakukan perkara yang diminati. Apabila terlalu mengarah, anda mudah berasa kesunyian atau bersendirian. Kejayaan dan kuasa datang apabila anda memimpin secara tegas namun ikhlas, memahami dan berhemah.',
    selebriti: 'Arsene Wenger, Tom Hanks',
    hobi: 'Gemar tampil kemas, menyerlah dan menghargai barangan berkualiti tinggi, elegan atau berjenama serta suka mengumpul perhiasan dengan cermat.',
    ideaSampingan: ['Perniagaan barangan berjenama & aksesori elegan', 'Jualan jam tangan, kasut & beg eksklusif', 'Perkhidmatan perundingan & bimbingan kepimpinan'],
    kereta: {
      huraian: 'Sering dipandu bersendirian oleh pemiliknya dan jarang dibenarkan orang lain memandu. Suasana di dalamnya agak tegas dan mudah tercetus kata-kata yang mengguris perasaan jika emosi tidak dikawal.',
      masalah: 'Kemalangan kecil, kerosakan badan kereta, enjin dan alat ganti berasaskan besi yang kerap bertukar.',
      warnaSesuai: ['Hijau', 'Kuning', 'Coklat'],
    },
    coverTelefon: 'Besi dan plastik',
  },
  2: {
    nombor: 2,
    elemen: 'Air',
    lambang: 'Pendamai / Seni Suara',
    rahsiaQuran: 'Lambang pasangan, kejadian alam, bumi, langit dan unsur air.',
    kataKunci: 'Suara / Pendamai / Komunikasi',
    ringkasan: 'Suka bercakap, berhati lembut, menarik perhatian ramai dan penuh kelembutan.',
    pro: 'Berkemahiran tinggi dengan personaliti menarik, tenang dan selamba. Peramah, mengutamakan kebersihan, rajin, berfikiran matang, baik hati dan prihatin terhadap kebajikan orang lain. Apabila diberi tugasan, akan berusaha menyempurnakannya dengan sebaik mungkin.',
    kontra: 'Adakalanya kurang keyakinan terhadap kebolehan diri sendiri. Mendengar nasihat tetapi tidak semestinya mengikut. Mudah mengutamakan orang lain sehingga berkorban secara berlebihan dan sukar berkata tidak.',
    huraian: 'Dianugerahkan kelebihan suara dan komunikasi yang baik, menjadikan anda pendamai, kawan ideal dan rakan sekerja yang sangat membantu. Kerana sifat penyayang dan pemaaf, kunci kejayaan anda ialah bekerjasama dengan pihak yang memberikan hala tuju jelas sambil membina ketegasan diri.',
    selebriti: 'Dr. Fadzli Yaacob, Adi Putra',
    hobi: 'Memiliki bakat suara dan komunikasi semula jadi—sesuai dalam pengacaraan, pengajaran, penyampaian dan aktiviti sosial.',
    ideaSampingan: ['Pengacara majlis (MC), DJ & pengerusi acara hujung minggu', 'Kelas vokal, berzanji/marhaban atau tazkirah', 'Personal coaching & latihan komunikasi'],
    kereta: {
      huraian: 'Kebiasaannya dinaiki oleh dua orang atau lebih dan sering meriah dengan radio, nyanyian, nasihat atau perbualan sepanjang perjalanan.',
      masalah: 'Penyaman udara (aircond), tayar dan suhu enjin yang melibatkan sistem air. Kenderaan ini juga mudah kotor dan perlu kerap dibasuh.',
      warnaSesuai: ['Merah', 'Ungu', 'Oren', 'Silver', 'Putih', 'Biru', 'Pink', 'Hitam'],
    },
    coverTelefon: 'Besi dan plastik',
  },
  3: {
    nombor: 3,
    elemen: 'Api',
    lambang: 'Ketelitian / Aktif',
    rahsiaQuran: 'Lambang pergerakan dan pengulangan seperti 3× wuduk serta 33 tasbih, tahmid dan takbir.',
    kataKunci: 'Aktif / Ketelitian / Serba Boleh',
    ringkasan: 'Agresif, tidak sabar, pantas, bersemangat tinggi dan jiwanya suka bertindak segera.',
    pro: 'Individu serba boleh, idealistik, aktif dan berpandangan jauh. Mampu membezakan perkara baik dan buruk, mudah bergaul, ceria, kreatif serta mempunyai kelebihan lisan dalam penulisan, percakapan dan persembahan.',
    kontra: 'Kadangkala terlalu agresif, kurang sabar dan mudah melenting. Cenderung mengambil mudah sesuatu perkara, jarang menamatkan projek yang dimulakan dan perlu menjaga tutur kata agar tidak terlalu lepas.',
    huraian: 'Nombor tiga melambangkan keseimbangan anggota, jiwa dan roh. Anda dilihat lincah, mesra dan pantas berfikir. Dengan disiplin menamatkan tugasan serta mengawal nada percakapan, bakat serba boleh anda mampu membawa kehidupan yang selesa dan berjaya.',
    selebriti: 'Cristiano Ronaldo, Wayne Rooney',
    hobi: 'Sangat lasak, gemar bersukan, seni mempertahankan diri dan aktif dalam dunia masakan.',
    ideaSampingan: ['Kelas/persembahan silat & seni bela diri di majlis', 'Katering kecil, tempahan masakan & rumah terbuka', 'Latihan kecergasan dan aktiviti sukan lasak'],
    kereta: {
      huraian: 'Sering digunakan untuk perjalanan jauh, aktiviti pantas dan mengangkut barang keperluan atau masakan. Pemiliknya gemar menghias atau mengubah suai kenderaan.',
      masalah: 'Pendawaian, sistem elektrikal, fius, lampu tidak menyala dan komponen berkaitan haba atau bahan api.',
      warnaSesuai: ['Putih', 'Emas', 'Silver', 'Hijau'],
    },
    coverTelefon: 'Besi dan plastik',
  },
  4: {
    nombor: 4,
    elemen: 'Kayu',
    lambang: 'Perancangan dan Ilmu',
    rahsiaQuran: 'Lambang ilmu pengetahuan iaitu 4 kitab yang diturunkan dan 4 mazhab.',
    kataKunci: 'Perancangan / Ilmu / Konservatif',
    ringkasan: 'Perancang, pencari pengetahuan, kebijaksanaan, berpendidikan dan berprinsip.',
    pro: 'Gemar belajar, bekerja tekun, tabah dan memiliki strategi jelas. Berjiwa seni, boleh dipercayai, mudah menyesuaikan diri, berkarisma dan pantas bangkit semula apabila berdepan kegagalan.',
    kontra: 'Gemar memendam perasaan dan sukar meluahkan ketidakpuasan hati. Kadangkala terlalu fokus pada perkara remeh, bersikap degil atau konservatif sehingga mengabaikan pandangan sekeliling.',
    huraian: 'Anda sangat menghargai sistem, logik dan perkara praktikal serta mampu mengekalkan tumpuan lebih lama daripada orang lain. Anda setia dan teratur; apabila anda belajar membuka minda melihat gambaran besar dan berkongsi perasaan secara sihat, hubungan serta kejayaan akan jauh lebih harmoni.',
    selebriti: 'Bill Gates, Alex Ferguson',
    hobi: 'Berkreativiti tinggi dan mahir dalam seni halus yang memerlukan ketelitian serta gemar menuntut atau mengajar ilmu.',
    ideaSampingan: ['Gubahan kek majlis & dulang hantaran', 'Solekan pengantin & seni halus kreatif', 'Kelas tuisyen, pengajian agama & bengkel hujung minggu'],
    kereta: {
      huraian: 'Sering menjadi ruang menuntut ilmu dengan audio tazkirah, syarahan atau bahan bacaan di dalam kereta. Biasanya dipandu oleh golongan pendidik atau peminat ilmu.',
      masalah: 'Cat mudah terkopek, badan kereta calar akibat ranting kayu/pokok dan penjagaan permukaan luar.',
      warnaSesuai: ['Kuning', 'Coklat', 'Beige'],
    },
    coverTelefon: 'Plastik',
  },
  5: {
    nombor: 5,
    elemen: 'Tanah',
    lambang: 'Perintis / Perubahan',
    rahsiaQuran: 'Lambang perubahan berdasarkan 5 Rukun Islam.',
    kataKunci: 'Pencarian / Perubahan / Perintis',
    ringkasan: 'Degil, beremosi, sibuk, berprinsip, berani dan sentiasa mencari perubahan baharu.',
    pro: 'Memiliki kepimpinan kuat, berani mengambil risiko dan gemar meneroka perkara baharu. Realistik, tegas, berkarisma, rajin dan sentiasa melihat setiap pengalaman hidup sebagai peluang pembelajaran.',
    kontra: 'Keras kepala apabila sudah membuat keputusan, mudah cerewet pada hal kecil, sukar berehat dan kadangkala kurang teliti menyudahkan kerja kerana sentiasa mengejar perubahan seterusnya.',
    huraian: 'Anda mempunyai tenaga dan semangat perintis yang tinggi, tidak suka rutin yang sama dan gemar kebebasan. Dunia bagi anda ialah medan pembelajaran. Apabila anda belajar bertenang, meneliti fakta sebelum bertindak dan konsisten dalam satu bidang, anda akan sangat dihormati.',
    selebriti: 'Abraham Lincoln, Tun Abdullah Ahmad Badawi',
    hobi: 'Suka mencuba perkara baharu, mengubah suai sesuatu agar lebih menarik serta mengikut aliran semasa (trending).',
    ideaSampingan: ['Perniagaan bermusim & produk trending', 'Solekan/andaman, jahitan & fesyen', 'Projek ubah suai, kraf & masakan kreatif'],
    kereta: {
      huraian: 'Kerap bertukar pemandu dan pemiliknya suka mengubah suai dari bahagian enjin hingga ke ekzos. Selalu menempuh jalan berdebu, tanah atau pasir.',
      masalah: 'Kerosakan kerap akibat modifikasi, kekotoran tanah/lumpur dan ketegangan semasa pemanduan.',
      warnaSesuai: ['Biru', 'Hitam'],
    },
    coverTelefon: 'Plastik',
  },
  6: {
    nombor: 6,
    elemen: 'Logam/Besi',
    lambang: 'Romantis / Duit',
    rahsiaQuran: 'Lambang keduniaan kerana alam diciptakan selama 6 hari.',
    kataKunci: 'Wang / Kemewahan / Romantis',
    ringkasan: 'Kekayaan, kebijaksanaan, kepimpinan, keadilan dan mengutamakan kekeluargaan.',
    pro: 'Bersopan santun, berbudi bahasa dan bercita rasa tinggi. Berpotensi mengurus harta dan kekayaan dengan baik, menjaga kebajikan orang bawahan, mudah menyesuaikan diri serta sering menjadi pendamai.',
    kontra: 'Perfectionist yang mahukan ketepatan tinggi, agak degil, tidak mudah menerima arahan daripada pihak yang bukan ketuanya dan kadangkala melakukan sesuatu berdasarkan manfaat tertentu.',
    huraian: 'Cinta, keadilan dan kekeluargaan menjadi tunjang kebahagiaan anda. Anda amat berpotensi dalam pendidikan, seni, kewangan dan kepimpinan masyarakat. Kekuatan terbesar anda ialah kebolehan menyatukan dua pihak yang bertelagah supaya mencapai persefahaman.',
    selebriti: 'Warren Buffett, Albert Einstein',
    hobi: 'Citarasa fesyen tinggi, suka berpenampilan menawan, memotivasikan orang serta berminat dengan barangan bernilai seperti emas.',
    ideaSampingan: ['Simpanan/dagangan emas patuh syariah', 'Fesyen, butik & aksesori kecantikan', 'Khidmat kaunseling, runding cara & motivasi'],
    kereta: {
      huraian: 'Kenderaan yang kemas, cantik dan banyak digunakan untuk urusan kewangan, perniagaan serta hiburan bersama teman atau keluarga. Jaga adab dan niat semasa menggunakannya.',
      masalah: 'Cat luaran, alat ganti berasaskan besi dan kemalangan kecil.',
      warnaSesuai: ['Hijau', 'Kuning', 'Coklat'],
    },
    coverTelefon: 'Besi dan plastik',
  },
  7: {
    nombor: 7,
    elemen: 'Air',
    lambang: 'Intelektual / Penyokong',
    rahsiaQuran: 'Lambang kerohanian dan manusia (7 martabat nafsu dan 7 lapisan langit).',
    kataKunci: 'Kawan / Penyokong / Keluarga / Intelektual',
    ringkasan: 'Bertuah, banyak sokongan, pemikir mendalam, suka kedamaian dan peka.',
    pro: 'Kemahiran dan ketelitian tinggi, pemikir mendalam, menghargai budi bahasa serta menyukai ketenangan dan keaslian. Mempunyai gerak hati (instinct) yang kuat dan minda yang mudah menyerap pelbagai ilmu.',
    kontra: 'Sensitif terhadap persekitaran, mudah berubah angin atau keputusan, gemar berahsia dan kadangkala kelihatan dingin pada pandangan luar. Perlu lebih menghargai persahabatan sejati.',
    huraian: 'Anda seorang pencari kebenaran yang mengkaji sesuatu perkara berdasarkan fakta dan sebab musabab. Kekuatan rohani serta empati anda tinggi; apabila anda mengawal emosi dengan baik dan terbuka dalam berkomunikasi, ramai penyokong akan menghargai keikhlasan anda.',
    selebriti: 'Michael Jackson, Mawi',
    hobi: 'Menggemari aktiviti kekeluargaan, bersosial bersama rakan, aktiviti santai luar rumah dan dunia kanak-kanak.',
    ideaSampingan: ['Perniagaan internet & perkhidmatan sosial', 'Produk/permainan & aktiviti kanak-kanak', 'Pengurusan acara keluarga & rekreasi'],
    kereta: {
      huraian: 'Kenderaan yang melambangkan kemasyarakatan—sering membawa penumpang lebih dari dua orang, sesuai untuk keluarga, sukarelawan, jaringan perniagaan atau e-hailing.',
      masalah: 'Kebocoran air, penyejuk (coolant), penyaman udara, kipas, pengelap cermin dan risiko banjir.',
      warnaSesuai: ['Merah', 'Ungu', 'Pink', 'Oren'],
    },
    coverTelefon: 'Besi dan plastik',
  },
  8: {
    nombor: 8,
    elemen: 'Api',
    lambang: 'Penyelesaian / Tanggungjawab',
    rahsiaQuran: 'Lambang tanggungjawab merujuk kepada 8 malaikat yang memikul Arasy.',
    kataKunci: 'Tanggungjawab / Tekanan / Penyelesai',
    ringkasan: 'Banyak tekanan, rajin, bertanggungjawab, adil, tegas dan mahir mengurus.',
    pro: 'Aktif, bermoral tinggi, boleh dipercayai dan hebat menyelesaikan masalah. Berkebolehan mengurus jabatan, perniagaan, projek serta institusi keluarga dengan tabah, waras dan berterus terang.',
    kontra: 'Nampak kuat di luar namun sebenarnya sensitif. Adakalanya matlamat kelihatan kabur kerana sibuk mengurus terlalu banyak perkara dan berisiko terlepas peluang jika leka dengan hiburan.',
    huraian: 'Anda sentiasa dicari orang untuk membantu menyelesaikan masalah. Dengan perancangan yang jelas serta fokus pada keutamaan, tenaga kerja keras dan sifat adil anda mampu mengangkat anda ke tahap pengurusan dan kejayaan yang kukuh.',
    selebriti: 'Steven Gerrard',
    hobi: 'Sangat rajin, meminati kerja-kerja perkhidmatan, penyelenggaraan dan pengurusan projek praktikal.',
    ideaSampingan: ['Perkhidmatan cuci kereta & pembersihan rumah', 'Sewaan kanopi & pengurusan acara/logistik', 'Kedai gunting rambut atau servis penyelenggaraan'],
    kereta: {
      huraian: 'Banyak digunakan untuk urusan perniagaan, memunggah barangan berat, kerja teknikal atau perkhidmatan bantuan jalan raya. Suasana kerja di dalamnya kadang mencetuskan tekanan.',
      masalah: 'Fius, pendawaian, meter, lampu dan sistem elektrikal atau enjin.',
      warnaSesuai: ['Putih', 'Emas', 'Silver'],
    },
    coverTelefon: 'Besi dan plastik',
  },
  9: {
    nombor: 9,
    elemen: 'Kayu',
    lambang: 'Glamour / Pelengkap',
    rahsiaQuran: 'Lambang Asmaul Husna (99 nama Allah) iaitu simbol kejayaan dan kesempurnaan.',
    kataKunci: 'Kejayaan / Aset / Glamour',
    ringkasan: 'Berfikiran perniagaan, berorientasikan aset, optimistik, motivator dan mudah menarik perhatian.',
    pro: 'Optimistik, berfikiran terbuka, beradab, pintar, peka dan disenangi ramai. Pandai menghiburkan hati orang lain, fleksibel, cepat bertindak serta mampu menanggung beban dengan tabah.',
    kontra: 'Mudah mengikut perasaan, kadangkala cepat berputus asa apabila berdepan rintangan berat dan mungkin berasa kesunyian walaupun dikelilingi ramai kenalan.',
    huraian: 'Anda mempunyai daya tarikan semula jadi sebagai motivator dan pembuka peluang baharu. Anda juga gemar mendalami hal kerohanian serta falsafah hidup. Mengimbangi emosi dan memberi perhatian kepada orang bawahan akan menjadikan kejayaan anda lebih bermakna dan berkekalan.',
    selebriti: 'Xifu Ihsan, Elvis Presley',
    hobi: 'Gemar membeli-belah, memborong, menghargai barangan antik atau nadir (rare) serta berjenaka.',
    ideaSampingan: ['Koleksi barangan antik, syiling lama & kraf tradisional', 'Perniagaan barangan terpakai/preloved & borong', 'Kandungan hiburan, motivasi & seni visual'],
    kereta: {
      huraian: 'Kerap digunakan untuk membeli-belah, memborong atau membawa penumpang yang ramah dan suka berjenaka. Bahagian dalaman mudah dipenuhi barang yang disimpan lama.',
      masalah: 'Kerosakan badan kereta/cat, tercalar ranting pokok, habuk dan tanah.',
      warnaSesuai: ['Kuning', 'Coklat', 'Hijau'],
    },
    coverTelefon: 'Plastik',
  },
};

export const POLA_3_DATA: Pola3Entry[] = [
  {
    kumpulan: '123 / 213',
    kod: ['123', '213', '132', '231', '312', '321'],
    tajuk: 'Kekuatan Suara & Penyampaian',
    kategori: 'campuran',
    huraian: [
      'Memiliki kekuatan pada suara, pandai bercakap dan pantas menyampaikan idea.',
      'Sesuai dalam bidang jualan, pemasaran, guru, trainer, motivator, nyanyian atau usahawan.',
      'Waspada: Mudah disabotaj, cenderung bercakap lepas atau tajam lidah — tingkatkan diplomasi komunikasi.',
    ],
  },
  {
    kumpulan: '134 / 314',
    kod: ['134', '314', '143', '413'],
    tajuk: 'Agresif Terhadap Ilmu',
    kategori: 'campuran',
    huraian: [
      'Sangat bersemangat dan agresif dalam menuntut atau mendalami ilmu.',
      'Bagus dalam bidang pendidikan dan penyelidikan.',
      'Waspada: Mudah sibuk berlebihan dan cepat panas baran.',
    ],
  },
  {
    kumpulan: '145 / 415',
    kod: ['145', '415', '154', '514'],
    tajuk: 'Perancang Besar & Waspada Idea',
    kategori: 'waspada',
    huraian: [
      'Perancang yang baik tetapi berisiko kurang dari segi perlaksanaan.',
      'Berhati-hati supaya idea tidak mudah dicuri atau rancangan disabotaj.',
    ],
  },
  {
    kumpulan: '156 / 516',
    kod: ['156', '516', '165', '615'],
    tajuk: 'Tugas Luar Kawasan',
    kategori: 'campuran',
    huraian: [
      'Cenderung bekerja di luar kawasan (outstation) dan kerap bergerak atas urusan kerja.',
    ],
  },
  {
    kumpulan: '189 / 819',
    kod: ['189', '819', '198', '918'],
    tajuk: 'Pengembara & Aktif Bergerak',
    kategori: 'campuran',
    huraian: [
      'Sentiasa bergerak ke sana sini, kerap travel atau outstation dan kurang gemar duduk statik.',
      'Mudah bosan jika tiada aktiviti perjalanan; perlu urus tenaga supaya tidak tertekan.',
    ],
  },
  {
    kumpulan: '235 / 325',
    kod: ['235', '325', '253', '523'],
    tajuk: 'Peka & Mudah Beremosi',
    kategori: 'waspada',
    huraian: [
      'Beremosi, mudah terusik dan cepat baran.',
      'Sangat peka dan spontan terhadap keadaan sekeliling; elak pertelingkahan berpunca daripada nada suara.',
    ],
  },
  {
    kumpulan: '246 / 426',
    kod: ['246', '426', '264', '624'],
    tajuk: 'Bakat Syarahan & Ceramah',
    kategori: 'positif',
    huraian: [
      'Mahir dalam memberi syarahan, ceramah, kuliah atau pembentangan ilmu.',
    ],
  },
  {
    kumpulan: '257 / 527',
    kod: ['257', '527', '275', '725'],
    tajuk: 'Pengaruh & Rangkaian Luas',
    kategori: 'positif',
    huraian: [
      'Mudah meyakinkan orang, pandai memujuk dan memiliki ramai kawan serta penyokong.',
    ],
  },
  {
    kumpulan: '336 / 636',
    kod: ['336', '636', '363', '633'],
    tajuk: 'Aliran Wang Tunai Pantas',
    kategori: 'campuran',
    huraian: [
      'Pergerakan wang tunai yang aktif dan pantas.',
      'Duit mudah masuk namun perlu kawalan supaya tidak cepat keluar (sesuai kajian pasaran saham/dagangan berdisiplin).',
    ],
  },
  {
    kumpulan: '339 / 393 / 933',
    kod: ['339', '393', '933'],
    tajuk: 'Kejayaan Singkat & Dinamik',
    kategori: 'waspada',
    huraian: [
      'Cepat meningkat naik dan berpotensi cepat menurun jika tiada strategi pengimbangan.',
      'Sering sesuai dengan kerja kontrak, projek jangka pendek atau perniagaan bergerak di pelbagai lokasi.',
    ],
  },
  {
    kumpulan: '347 / 437',
    kod: ['347', '437', '374', '734'],
    tajuk: 'Tarikan Penyokong',
    kategori: 'positif',
    huraian: [
      'Pandai berkawan dan menarik penyokong yang baik.',
      'Sesuai dalam bidang takaful, pemasaran hubungan dan perkhidmatan pelanggan.',
    ],
  },
  {
    kumpulan: '358 / 538',
    kod: ['358', '538', '385', '835'],
    tajuk: 'Agresif & Mudah Tertekan',
    kategori: 'waspada',
    huraian: [
      'Bersifat agresif, spontan, moody dan mudah stres.',
      'Utamakan pengurusan emosi dan rehat yang mencukupi.',
    ],
  },
  {
    kumpulan: '369 / 639',
    kod: ['369', '639', '396', '936', '693', '963'],
    tajuk: 'Pelaburan Jangka Panjang & Aset',
    kategori: 'positif',
    huraian: [
      'Berpotensi baik dalam pelaburan jangka panjang dan pembinaan aset mampan.',
    ],
  },
  {
    kumpulan: '382 / 832',
    kod: ['382', '832', '238', '283'],
    tajuk: 'Gerak Hati Kuat & Rezeki Tak Disangka',
    kategori: 'positif',
    huraian: [
      'Memiliki gerak hati (instinct) yang tajam dan hati yang baik.',
      'Berpotensi menerima rezeki tanpa disangka dan sesuai dalam bidang rawatan/kesihatan. Waspada cepat marah.',
    ],
  },
  {
    kumpulan: '456 / 546',
    kod: ['456', '546', '465', '645'],
    tajuk: 'Amanah Aliran Kewangan',
    kategori: 'waspada',
    huraian: [
      'Kerap terlibat dalam pengurusan aliran wang.',
      'Wajib menjaga amanah dan ketelusan bagi mengelakkan sebarang salah laku atau rasuah.',
    ],
  },
  {
    kumpulan: '459 / 549 / 495',
    kod: ['459', '549', '495', '594', '945', '954'],
    tajuk: 'Firasat, Ilham & Keenam Deria',
    kategori: 'positif',
    huraian: [
      'Memiliki gerak hati tajam (6th sense), firasat dan ilham yang tinggi.',
      'Sesuai dalam bidang rawatan, produk kesihatan atau terapi. Gunakan kebijaksanaan secara beretika.',
    ],
  },
  {
    kumpulan: '472 / 742',
    kod: ['472', '742', '427', '247'],
    tajuk: 'Perkongsian Ilmu Melalui Suara',
    kategori: 'positif',
    huraian: [
      'Suka berkongsi ilmu pengetahuan melalui percakapan, pengajaran dan penyampaian.',
    ],
  },
  {
    kumpulan: '483 / 843',
    kod: ['483', '843', '438', '348'],
    tajuk: 'Kreatif, Inovatif & Mudah Bosan',
    kategori: 'campuran',
    huraian: [
      'Bijak, banyak idea, kreatif, inovatif dan rajin mencari kejayaan.',
      'Waspada: Mudah bosan, sering tukar citarasa dan kurang tetap pendirian jika tiada fokus.',
    ],
  },
  {
    kumpulan: '573 / 753 / 537',
    kod: ['573', '753', '537', '357', '375', '735'],
    tajuk: 'Pergaulan Golongan Kenamaan & Tender',
    kategori: 'campuran',
    huraian: [
      'Mudah bergaul dengan orang kenamaan, VIP, pentadbiran atau urusan tender kerajaan.',
      'Waspada: Risiko sabotaj dalam persekitaran persaingan tinggi.',
    ],
  },
  {
    kumpulan: '666',
    kod: ['666'],
    tajuk: 'Sangat Berhati-hati Dengan Wang',
    kategori: 'campuran',
    huraian: [
      'Mempunyai naluri kawalan wang yang sangat teliti dan berhati-hati dalam perbelanjaan.',
    ],
  },
  {
    kumpulan: '678 / 768 / 876',
    kod: ['678', '768', '876', '687', '786', '867'],
    tajuk: 'Mahir Urus Tanggungjawab & Servis',
    kategori: 'positif',
    huraian: [
      'Orang gemar memberi kepercayaan dan tanggungjawab. Sangat sesuai dalam bidang perkhidmatan.',
      'Walaupun kerap mengeluarkan belanja untuk pasukan atau ketua, tetap mendapat pulangan dan keuntungan.',
    ],
  },
  {
    kumpulan: '696 / 966',
    kod: ['696', '966', '669'],
    tajuk: 'Jiwa Usahawan & Mudah Untung',
    kategori: 'positif',
    huraian: [
      'Sangat berminat berniaga, berani mengambil risiko terancang dan mudah meraih keuntungan.',
      'Potensi tinggi menjadi usahawan berjaya dan dermawan.',
    ],
  },
  {
    kumpulan: '729 / 279 / 927',
    kod: ['729', '279', '927', '792', '297', '972'],
    tajuk: 'Pelaris & Tarikan Khalayak',
    kategori: 'positif',
    huraian: [
      'Menawan, mudah meyakinkan orang dan ramai pengikut (pelaris).',
      'Bagus dalam bidang pemasaran jaringan, takaful, pengambilan ahli dan keusahawanan.',
    ],
  },
  {
    kumpulan: '888',
    kod: ['888'],
    tajuk: 'Tenaga Hiperaktif',
    kategori: 'campuran',
    huraian: [
      'Sangat bertenaga, hiperaktif dan sentiasa ingin menyelesaikan pelbagai tugas serentak.',
    ],
  },
  {
    kumpulan: '999',
    kod: ['999'],
    tajuk: 'Peluang Besar & Perlu Keseimbangan',
    kategori: 'campuran',
    huraian: [
      'Terbuka banyak peluang dan kejayaan besar, namun boleh berasa kesunyian jika kurang hubungan rapat.',
    ],
  },
  {
    kumpulan: '175',
    kod: ['175', '571', '715'],
    tajuk: 'Membina Jaringan Dengan Cabaran',
    kategori: 'waspada',
    huraian: ['Berusaha sendiri membina rangkaian penyokong namun kerap menemui halangan awal.'],
  },
  {
    kumpulan: '584 / 854',
    kod: ['584', '854'],
    tajuk: 'Emosi & Tekanan Berubah',
    kategori: 'waspada',
    huraian: ['Cepat stres, mood berubah-ubah dan sentiasa mencari kejayaan sehingga mudah bosan.'],
  },
  {
    kumpulan: '371 / 731',
    kod: ['371', '731'],
    tajuk: 'Tekanan & Beban Tanggungjawab',
    kategori: 'waspada',
    huraian: ['Kerap menerima desakan dan tanggungjawab tambahan daripada orang sekeliling.'],
  },
  {
    kumpulan: '821 / 281',
    kod: ['821', '281'],
    tajuk: 'Bekerja Sendiri & Bicara Bisnes',
    kategori: 'positif',
    huraian: ['Gemar berbincang hal perniagaan dan cenderung berdikari atau bekerja sendiri.'],
  },
  {
    kumpulan: '112',
    kod: ['112', '211'],
    tajuk: 'Berdikari & Rakan Kongsi',
    kategori: 'waspada',
    huraian: ['Sangat berdikari dan berpendirian tegas; berhati-hati dalam urusan perkongsian.'],
  },
  {
    kumpulan: '167 / 617',
    kod: ['167', '617'],
    tajuk: 'Cari Rezeki Tanpa Bergantung',
    kategori: 'campuran',
    huraian: ['Sering membantu orang lain dari segi wang; perlu membina pendapatan sendiri secara bebas.'],
  },
  {
    kumpulan: '178 / 718',
    kod: ['178', '718'],
    tajuk: 'Memikirkan Masalah Orang Lain',
    kategori: 'campuran',
    huraian: ['Banyak mengambil berat masalah orang lain; kadangkala berjodoh dengan pasangan berbeza usia ketara.'],
  },
  {
    kumpulan: '887',
    kod: ['887', '788'],
    tajuk: 'Tekanan Dalam Keramaian',
    kategori: 'waspada',
    huraian: ['Mudah berasa tertekan apabila berada dalam kelompok orang ramai tanpa ruang berehat.'],
  },
  {
    kumpulan: '898 / 988',
    kod: ['898', '988'],
    tajuk: 'Berjaya Dengan Tanggungjawab Besar',
    kategori: 'campuran',
    huraian: ['Rajin dan berjaya tetapi memikul tekanan serta tanggungjawab yang berat.'],
  },
  {
    kumpulan: '191 / 911',
    kod: ['191', '911'],
    tajuk: 'Berjaya Atas Usaha Sendiri',
    kategori: 'campuran',
    huraian: ['Mencapai kejayaan hasil usaha sendiri; kawal sifat terlalu keras kepala.'],
  },
  {
    kumpulan: '674 / 764',
    kod: ['674', '764'],
    tajuk: 'Wang Untuk Menuntut Ilmu',
    kategori: 'positif',
    huraian: ['Sanggup membelanjakan wang bagi mendapatkan ilmu pengetahuan.'],
  },
  {
    kumpulan: '461 / 641',
    kod: ['461', '641'],
    tajuk: 'Pelaburan Ilmu Diri',
    kategori: 'positif',
    huraian: ['Menukarkan wang menjadi ilmu dan kemahiran untuk pembangunan diri sendiri.'],
  },
  {
    kumpulan: '977 / 797',
    kod: ['977', '797'],
    tajuk: 'Tarikan Ramai Penyokong',
    kategori: 'positif',
    huraian: ['Berjaya menarik sokongan ramai rakan atau pelanggan.'],
  },
  {
    kumpulan: '922 / 292',
    kod: ['922', '292'],
    tajuk: 'Kelembutan & Motivasi Bisnes',
    kategori: 'positif',
    huraian: ['Lemah lembut dan gemar berkongsi topik perniagaan, kejayaan serta motivasi.'],
  },
  {
    kumpulan: '224',
    kod: ['224', '422'],
    tajuk: 'Suara, Ilmu & Berterus Terang',
    kategori: 'campuran',
    huraian: ['Peramah, suka berkongsi ilmu dengan suara, berterus terang dan sukar menyimpan rahsia.'],
  },
  {
    kumpulan: '595 / 955',
    kod: ['595', '955'],
    tajuk: 'Kurang Tetap Dalam Kerja',
    kategori: 'waspada',
    huraian: ['Berpendirian teguh tetapi kadangkala sukar kekal lama dalam satu pekerjaan.'],
  },
  {
    kumpulan: '562 / 652',
    kod: ['562', '652'],
    tajuk: 'Waspada Urusan Wang',
    kategori: 'waspada',
    huraian: ['Sangat bimbang tertipu namun masih perlu semak dokumen agar tidak terpedaya.'],
  },
  {
    kumpulan: '448',
    kod: ['448', '844'],
    tajuk: 'Ilmu & Pelan Perlu Tindakan',
    kategori: 'waspada',
    huraian: ['Banyak ilmu dan perancangan tetapi memerlukan disiplin tindakan supaya terlaksana.'],
  },
  {
    kumpulan: '268 / 628',
    kod: ['268', '628'],
    tajuk: 'Peranan Orang Tengah',
    kategori: 'positif',
    huraian: ['Sesuai sebagai broker, perantara atau pengurus komisen yang beretika.'],
  },
  {
    kumpulan: '772',
    kod: ['772', '277'],
    tajuk: 'Menarik Sokongan Melalui Suara',
    kategori: 'positif',
    huraian: ['Berupaya menarik ramai penyokong melalui komunikasi dan tutur kata yang meyakinkan.'],
  },
  {
    kumpulan: '685 / 865',
    kod: ['685', '865'],
    tajuk: 'Usaha Tambahan Untuk Kewangan',
    kategori: 'waspada',
    huraian: ['Emosi perlu distabilkan dan perlu berusaha lebih gigih untuk memperoleh hasil kewangan.'],
  },
  {
    kumpulan: '551',
    kod: ['551', '155'],
    tajuk: 'Halangan & Kemandirian',
    kategori: 'waspada',
    huraian: ['Menghadapi banyak cabaran dan kerap menyelesaikannya secara sendirian.'],
  },
  {
    kumpulan: '944 / 494',
    kod: ['944', '494'],
    tajuk: 'Citarasa Tinggi',
    kategori: 'campuran',
    huraian: ['Memiliki citarasa tinggi dan menghargai kualiti serta penampilan.'],
  },
  {
    kumpulan: '775',
    kod: ['775', '577'],
    tajuk: 'Rangkaian Luas & Pengaruh Luar',
    kategori: 'campuran',
    huraian: ['Ramai kenalan namun perlu tegas agar tidak mudah dipengaruhi pihak lain.'],
  },
];

// Kamus penuh 81 kombinasi Pola 2 Angka (1-1 hingga 9-9) daripada PDF ms. 55–67
export const POLA_2_DATA: Record<string, string> = {
  '1-1': 'Tidak terlalu formal dalam melakukan sesuatu tetapi pandai berdikari, mahir berkomunikasi dan boleh menjadi orang tengah.',
  '1-2': 'Pandai berkomunikasi dan memiliki suara yang baik.',
  '1-3': 'Panas baran dan kurang sabar. Sentiasa sibuk, agresif dan bergerak pantas.',
  '1-4': 'Suka membuat perancangan sendiri dengan baik tetapi kurang di peringkat pelaksanaan.',
  '1-5': 'Mempunyai pendirian dan prinsip sendiri. Kerap bergerak ke sana ke mari atas urusan kerja.',
  '1-6': 'Seorang yang terkini (up-to-date). Mencapai kejayaan dan kekayaan melalui usaha sendiri tanpa bergantung pada orang lain.',
  '1-7': 'Seorang pemimpin yang tegas. Berpotensi berkahwin dengan pasangan yang jauh lebih tua atau lebih muda.',
  '1-8': 'Sentiasa sibuk sehingga tertekan. Lebih banyak memberi daripada menerima (dermawan).',
  '1-9': 'Terlibat dalam perniagaan atau kerjaya yang memerlukan kerja sendiri. Kejayaan bergantung pada diri sendiri.',
  '2-1': 'Terlalu tegas sehingga kadangkala kurang mengambil kira perasaan orang lain.',
  '2-2': 'Hati lembut dan peramah namun kurang pandai menyimpan rahsia. Seimbangkan antara memberi dan menerima.',
  '2-3': 'Mudah panas baran dan terlepas cakap tanpa disedari. Berhati-hati supaya tidak mudah dihasut.',
  '2-4': 'Seorang penyampai yang baik dan bijaksana.',
  '2-5': 'Bercakap dengan penuh yakin dan berprinsip. Mudah menarik perhatian orang lain.',
  '2-6': 'Mempunyai cara sendiri untuk berjaya dan membina kekayaan. Kerap bercakap mengenai kewangan.',
  '2-7': 'Berkarisma dan mudah menarik perhatian ramai; jaga batas pergaulan dengan penuh hikmah.',
  '2-8': 'Sangat sibuk, ramah bercakap dan sesuai untuk promosi jualan.',
  '2-9': 'Gemar berbincang dan bercakap mengenai hal-hal perniagaan.',
  '3-1': 'Beremosi dan kadangkala hilang arah dalam kitaran. Perlukan dorongan untuk menyelesaikan tugasan.',
  '3-2': 'Ucapan terlalu berapi-api boleh mengundang salah faham. Kawal kelajuan dan kehalusan tutur kata.',
  '3-3': 'Emosional, agresif dan kurang sabar. Wang datang dan pergi pantas, namun berperwatakan kelakar.',
  '3-4': 'Perancang yang pantas; berfikir dan bertindak dengan cepat.',
  '3-5': 'Emosional, sukar diramal, angin mudah berubah dan cepat marah.',
  '3-6': 'Mempunyai pandangan tajam dalam peluang pelaburan namun cenderung terburu-buru dengan wang.',
  '3-7': 'Sikap terlalu agresif boleh menjauhkan penyokong; perlu lebih lembut menyantuni pasukan.',
  '3-8': 'Beremosi dan sentiasa sibuk. Permulaan mungkin mencabar dan jarang duduk diam di rumah atau pejabat.',
  '3-9': 'Sibuk mencari peluang perniagaan tetapi perlu teliti agar usaha tidak menjadi sia-sia.',
  '4-1': 'Merancang secara bersendirian tanpa pengetahuan orang lain; idea mudah ditiru jika tidak dilindungi.',
  '4-2': 'Perancang dan penyampai yang baik. Rezeki diperoleh melalui penyampaian.',
  '4-3': 'Perancang yang pantas dan mampu menyiapkan kerja dalam masa singkat serta menerima bantuan.',
  '4-4': 'Perancang yang pintar namun perlu memastikan pelan dilaksanakan untuk manfaat bersama.',
  '4-5': 'Percaya pada prinsip sendiri yang membawa kejayaan dan mempunyai matlamat tersendiri.',
  '4-6': 'Sentiasa merancang untuk keuntungan dan bekerja sendiri bagi mencapai matlamat.',
  '4-7': 'Perancang yang baik dan ramai penyokong; elak perbalahan kecil yang menjejaskan rancangan.',
  '4-8': 'Perancang yang sibuk dan sering tertekan; bertindak cermat agar rancangan membuahkan hasil.',
  '4-9': 'Seorang yang strategik dan merancang dengan teliti untuk kejayaan.',
  '5-1': 'Berprinsip tinggi, cenderung mengutamakan diri dan kerap mengembara atas urusan kerja.',
  '5-2': 'Berprinsip kuat dan agak degil; kadangkala berdepan halangan ketika menyuarakan pandangan.',
  '5-3': 'Beremosi, kurang sabar dan perlu berhati-hati agar tidak mudah dipengaruhi.',
  '5-4': 'Memiliki prinsip dan mudah berjaya; pertimbangkan kesan jangka panjang sebelum bertindak.',
  '5-5': 'Kedegilan dan emosi berlebihan boleh memudaratkan diri; belajar menerima pandangan baharu.',
  '5-6': 'Percaya prinsip sendiri untuk mendapatkan wang; cenderung sangat berjimat.',
  '5-7': 'Mempunyai peluang berurusan dengan pegawai tinggi atau individu berkedudukan.',
  '5-8': 'Beremosi dan sentiasa sibuk, namun seorang individu yang kreatif.',
  '5-9': 'Berdepan halangan dalam perniagaan jika berfikiran terlalu tertutup terhadap perubahan.',
  '6-1': 'Membelanjakan wang untuk menggembirakan kawan dan diri sendiri, di samping pandai berjimat.',
  '6-2': 'Wang datang daripada jualan, percakapan atau perkhidmatan. Pastikan sentiasa menepati janji.',
  '6-3': 'Terburu-buru dalam pelaburan tetapi berpotensi berjaya jika diurus dengan ilmu.',
  '6-4': 'Berhati-hati dalam soal wang dan sanggup membelanjakannya untuk pendidikan.',
  '6-5': 'Cermat dan bijak mengurus wang; tetap berwaspada supaya tidak mudah terpedaya.',
  '6-6': 'Aliran wang turun naik; sukar menyimpan tunai jika terlalu mengikut emosi dan kehendak.',
  '6-7': 'Sanggup membelanjakan wang untuk rakan dan penyokong atau individu berpengaruh.',
  '6-8': 'Sibuk ke sana sini mencari rezeki; utamakan pelaburan jangka panjang yang jelas pulangannya.',
  '6-9': 'Pelaburan berpotensi berjaya dan berani mengambil risiko yang terancang.',
  '7-1': 'Waspada terhadap orang sekeliling yang mungkin iri hati atau kurang ikhlas.',
  '7-2': 'Peramah dan mudah menarik perhatian ramai; pelihara batas pergaulan dengan penuh adab.',
  '7-3': 'Penyokong mudah datang dan pergi; bina kesetiaan melalui komunikasi yang tenang.',
  '7-4': 'Mempunyai ramai penasihat yang bijaksana.',
  '7-5': 'Berhati-hati terhadap kemungkinan disabotaj oleh rakan atau penyokong yang rapat.',
  '7-6': 'Penyokong sedia membantu dengan modal atau sokongan kewangan.',
  '7-7': 'Ramai penyokong dan daya tarikan tinggi; pimpin dengan empati tanpa mengambil kesempatan.',
  '7-8': 'Penyokong memberi tekanan yang akhirnya mendorong kepada kejayaan.',
  '7-9': 'Penyokong membantu mencapai kejayaan dan berpotensi menjadi rakan perniagaan.',
  '8-1': 'Rajin, sering risau dan memikul banyak beban. Lebih banyak memberi daripada menerima.',
  '8-2': 'Membawa tekanan tanggungjawab sejak awal; elak bercakap kosong dan fokus pada tindakan.',
  '8-3': 'Bekerja pantas tetapi mudah berdepan halangan dan beremosi; jarang berada di rumah.',
  '8-4': 'Tertekan merancang dengan banyak idea tetapi pelaksanaan perlahan; mudah bosan dalam bisnes.',
  '8-5': 'Banyak halangan dalam bertindak; kreatif tetapi kadangkala mencipta keraguan kepada diri sendiri.',
  '8-6': 'Kerap merantau dan bekerja keras sebelum menikmati hasil kewangan yang kukuh.',
  '8-7': 'Kerja keras dihargai tetapi jumlah penyokong yang ramai membawa tekanan tanggungjawab.',
  '8-8': 'Sangat sibuk, tertekan, beremosi dan perlu menjaga fokus.',
  '8-9': 'Perniagaan bermula baik namun perlu pembaharuan supaya tidak terperangkap dalam kitaran sama.',
  '9-1': 'Sentiasa melaksanakan pekerjaan bergantung kepada kemampuan diri sendiri.',
  '9-2': 'Suka berbincang hal perniagaan dan berkemampuan meyakinkan orang melalui percakapan.',
  '9-3': 'Cenderung terlibat dalam perniagaan jangka pendek sambil mencari bidang paling serasi.',
  '9-4': 'Sentiasa merancang perniagaan dan berilmu; tetapkan matlamat akhir yang lebih jelas.',
  '9-5': 'Perniagaan berhadapan halangan jika kurang memikirkan kepentingan bersama.',
  '9-6': 'Perniagaan berpotensi mendatangkan pulangan yang baik.',
  '9-7': 'Berkarisma dan menarik ramai rakan kongsi atau pelanggan dalam perniagaan.',
  '9-8': 'Kerja mungkin kurang pulangannya jika masa banyak dihabiskan berpindah-randah tanpa fokus.',
  '9-9': 'Perniagaan maju dan hebat dalam perhubungan awam; kawal sifat tamak dan jaga hubungan rapat.',
};

export const BAYANG_DATA: Record<number, BayangEntry> = {
  1: { asas: 1, bayang: 8, keterangan: 'Kejayaan secara kerohanian.' },
  2: { asas: 2, bayang: 7, keterangan: 'Cinta secara kerohanian.' },
  3: { asas: 3, bayang: 6, keterangan: 'Memiliki kebijaksanaan.' },
  4: { asas: 4, bayang: 5, keterangan: 'Membuat kebaikan secara berkumpulan.' },
  5: { asas: 5, bayang: 4, keterangan: 'Membuat kebaikan secara individu.' },
  6: { asas: 6, bayang: 3, keterangan: 'Sukakan pengetahuan.' },
  7: { asas: 7, bayang: 2, keterangan: 'Meluahkan dan memiliki cinta secara emosi.' },
  8: { asas: 8, bayang: 1, keterangan: 'Menuju aspirasi kebendaan.' },
  9: { asas: 9, bayang: 9, keterangan: 'Memberi perkhidmatan.' },
};

export const TENAGA_TERPENDAM_DATA: Record<number, TenagaTerpendamEntry> = {
  1: {
    nombor: 1,
    kelemahan: [
      'Sukar atau kurang gemar mengambil risiko.',
      'Tiada haluan sendiri, kurang berdikari dan sukar membuat keputusan.',
      'Mudah ragu, kurang tegas atau segan berkongsi fikiran dengan orang lain.',
    ],
    pembaikan: 'Latih diri membuat keputusan kecil setiap hari, berani menyatakan pandangan dan menjadi lebih tegas serta berkeyakinan.',
  },
  2: {
    nombor: 2,
    kelemahan: [
      'Kurang cermat mengurus perkara kecil.',
      'Sukar bercakap atau meluahkan perasaan; pemalu dan segan.',
      'Kurang menunjukkan simpati atau emosi terhadap orang lain.',
    ],
    pembaikan: 'Rapatkan hubungan keluarga, belajar mendengar serta menyokong keperluan pasangan atau rakan dengan lebih peka.',
  },
  3: {
    nombor: 3,
    kelemahan: [
      'Sukar mencetuskan kreativiti atau sifat seni.',
      'Sukar meluahkan bakat dan perasaan; cenderung pendiam dan suka bersendirian.',
    ],
    pembaikan: 'Tingkatkan daya kreativiti dengan menyertai aktiviti berwarna-warni, seni, muzik dan perbincangan imaginatif.',
  },
  4: {
    nombor: 4,
    kelemahan: [
      'Terlalu bergantung pada orang lain dan kurang berdikari.',
      'Jadual hidup tidak menentu serta sukar menumpukan perhatian menyiapkan kerja.',
      'Minat belajar yang perlu dipertingkatkan.',
    ],
    pembaikan: 'Amalkan jadual harian, semak pencapaian setiap malam dan siapkan satu tugasan utama sehingga tuntas.',
  },
  5: {
    nombor: 5,
    kelemahan: [
      'Kurang memberi perhatian kepada kesihatan tubuh badan.',
      'Cenderung bekerja tanpa rehat secukupnya.',
      'Kaku, celaru dan sukar bersantai.',
    ],
    pembaikan: 'Elakkan bekerja melampaui kemampuan, jadualkan rehat berkala dan luangkan masa untuk bersenam serta menenangkan fikiran.',
  },
  6: {
    nombor: 6,
    kelemahan: [
      'Sukar menjaga keharmonian atau kurang peka terhadap keperluan ahli keluarga.',
      'Kurang yakin bersosial sehingga berasa disisihkan.',
    ],
    pembaikan: 'Banyakkan aktiviti bersama keluarga, kerja sukarelawan dan latih adab bergaul dengan penuh mesra.',
  },
  7: {
    nombor: 7,
    kelemahan: [
      'Kurang atau sukar menumpukan perhatian.',
      'Kurang mendalami aspek kerohanian dan kesedaran diri.',
    ],
    pembaikan: 'Luangkan masa untuk muhasabah, amalan kerohanian, membaca dan meningkatkan fokus minda.',
  },
  8: {
    nombor: 8,
    kelemahan: [
      'Mudah bosan apabila tiada tekanan dan kurang mempunyai pendirian tetap.',
      'Sukar menyiapkan tugasan serta kurang mahir dalam urusan kewangan.',
    ],
    pembaikan: 'Pelajari asas pengurusan kewangan, tetapkan sasaran yang jelas dan manfaatkan bakat sedia ada secara konsisten.',
  },
  9: {
    nombor: 9,
    kelemahan: [
      'Sukar meluahkan sifat penyayang dan sukar memaafkan kisah lalu.',
      'Membuat keputusan tanpa usul periksa sehingga terlepas peluang.',
    ],
    pembaikan: 'Belajar memahami perasaan orang lain, berlapang dada memaafkan serta melihat situasi dari sudut pandang yang luas.',
  },
};

const KERJAYA_KAYU: { pekerjaan: string[]; perniagaan: string[] } = {
  pekerjaan: ['Pendidikan', 'Guru / Pensyarah', 'Pustakawan', 'Pertukangan', 'Pereka Fesyen', 'Tukang Kebun', 'Doktor', 'Ahli Farmasi', 'Pelukis', 'Penerbit', 'Pentadbir Pejabat', 'Pegawai Hutan', 'Ustaz / Ustazah', 'Kebudayaan'],
  perniagaan: ['Perabot', 'Kertas & Percetakan', 'Kedai Buku / Perpustakaan', 'Studio Rekaan & Lukisan', 'Herba & Nursery', 'Perladangan & Perhutanan', 'Kilang Papan', 'Farmasi & Essential Oil', 'Penjagaan Kulit (Skincare)', 'Keagamaan / Tasbih', 'Tayar / Getah'],
};

const KERJAYA_TANAH: { pekerjaan: string[]; perniagaan: string[] } = {
  pekerjaan: ['Broker Tanah', 'Perunding Perakaunan', 'Kontraktor', 'Pembinaan', 'Arkitek', 'Sekuriti', 'Pekebun / Peladang', 'Pembuat Pasu', 'Penternak', 'Pembajaan'],
  perniagaan: ['Hartanah', 'Pusat Kewangan', 'Jual Pasu & Seramik', 'Kedai Antik', 'Batu Permata', 'Sewaan Hartanah', 'Agro & Ternakan', 'Produk Asas Tanah / Garam', 'Bekas Makanan / Tupperware'],
};

const KERJAYA_LOGAM: { pekerjaan: string[]; perniagaan: string[] } = {
  pekerjaan: ['Peguam', 'Pegawai Bank', 'Perunding Kewangan', 'Perunding Amanah Saham', 'Perunding Insurans / Takaful', 'Pemajak', 'Pegawai Kerajaan', 'Tenaga Kerja Industri', 'Mekanik', 'Pegawai Keselamatan', 'Penyelidik Sains', 'Penguatkuasaan / Polis / Tentera'],
  perniagaan: ['Bengkel & Automotif', 'Jual Telefon & Gajet', 'Kedai Emas / Perak', 'Sim Kad & Aksesori Kereta', 'Jam Tangan', 'Alatan Sukan', 'Kedai Elektrik', 'Bursa Saham', 'Barangan Logam / Perlombongan', 'Pengangkutan', 'Kawalan Keselamatan'],
};

const KERJAYA_API: { pekerjaan: string[]; perniagaan: string[] } = {
  pekerjaan: ['Tukang Masak / Chef', 'Pembaca Berita', 'Model', 'Telekomunikasi', 'Juruterbang', 'Juru Rawat', 'Pelakon / Penulis', 'Pereka Fesyen', 'Karyawan Filem', 'Penyambut Tetamu', 'Ahli Psikologi', 'Runner / Delivery', 'Polis / Tentera / Bomba'],
  perniagaan: ['Restoran & Katering', 'Kargo & Logistik', 'Minyak & Gas', 'Stesen Minyak', 'Kosmetik & Minyak Wangi', 'Makanan Segera & Kantin', 'Fesyen', 'Pencahayaan', 'Gedung Serbaneka', 'Tenaga Kerja', 'Kilang & Peralatan'],
};

const KERJAYA_AIR: { pekerjaan: string[]; perniagaan: string[] } = {
  pekerjaan: ['Jurujual', 'Anak Kapal', 'Agensi', 'Pengurup Wang', 'Artis / Penari', 'Pekerja Bebas', 'Peniaga Gerai', 'Penyampai Berita', 'Wartawan', 'Posmen', 'Pemandu', 'Nelayan', 'Ahli Matematik / Falsafah', 'Diplomat'],
  perniagaan: ['Minuman & Air', 'Agensi Pelancongan', 'Agensi Insurans', 'Kafe & Gerai', 'Penapis Air', 'Internet & Penyiaran TV', 'Perkapalan', 'SPA & Mandian Garam', 'Suplemen & Produk Kesihatan', 'Cuci Kereta (Carwash)'],
};

export const KERJAYA_BY_ELEMEN: Record<ElemenKey, KerjayaChoice[]> = {
  'Logam/Besi': [
    { turutan: 'Pilihan Pertama', elemen: 'Kayu', ...KERJAYA_KAYU },
    { turutan: 'Pilihan Kedua', elemen: 'Tanah', ...KERJAYA_TANAH },
    { turutan: 'Pilihan Ketiga', elemen: 'Logam / Besi', ...KERJAYA_LOGAM },
  ],
  Air: [
    { turutan: 'Pilihan Pertama', elemen: 'Api', ...KERJAYA_API },
    { turutan: 'Pilihan Kedua', elemen: 'Logam / Besi', ...KERJAYA_LOGAM },
    { turutan: 'Pilihan Ketiga', elemen: 'Air', ...KERJAYA_AIR },
  ],
  Api: [
    { turutan: 'Pilihan Pertama', elemen: 'Logam / Besi', ...KERJAYA_LOGAM },
    { turutan: 'Pilihan Kedua', elemen: 'Kayu', ...KERJAYA_KAYU },
    { turutan: 'Pilihan Ketiga', elemen: 'Api', ...KERJAYA_API },
  ],
  Kayu: [
    { turutan: 'Pilihan Pertama', elemen: 'Tanah', ...KERJAYA_TANAH },
    { turutan: 'Pilihan Kedua', elemen: 'Air', ...KERJAYA_AIR },
    { turutan: 'Pilihan Ketiga', elemen: 'Kayu', ...KERJAYA_KAYU },
  ],
  Tanah: [
    { turutan: 'Pilihan Pertama', elemen: 'Air', ...KERJAYA_AIR },
    { turutan: 'Pilihan Kedua', elemen: 'Api', ...KERJAYA_API },
    { turutan: 'Pilihan Ketiga', elemen: 'Tanah', ...KERJAYA_TANAH },
  ],
};

export const WARNA_AURA_BY_ELEMEN: Record<ElemenKey, WarnaAuraEntry> = {
  'Logam/Besi': {
    label: 'Asas 1 dan 6',
    elemen: 'Logam/Besi',
    wow: ['Hijau'],
    energi: ['Coklat', 'Kuning', 'Beige'],
    stabil: ['Putih', 'Emas', 'Silver'],
    lemah: ['Biru', 'Hitam', 'Merah', 'Ungu', 'Oren', 'Pink'],
  },
  Air: {
    label: 'Asas 2 dan 7',
    elemen: 'Air',
    wow: ['Merah', 'Ungu', 'Oren', 'Pink'],
    energi: ['Putih', 'Emas', 'Silver'],
    stabil: ['Biru', 'Hitam'],
    lemah: ['Coklat', 'Kuning', 'Beige', 'Hijau'],
  },
  Api: {
    label: 'Asas 3 dan 8',
    elemen: 'Api',
    wow: ['Putih', 'Emas', 'Silver'],
    energi: ['Hijau'],
    stabil: ['Merah', 'Ungu', 'Oren', 'Pink'],
    lemah: ['Coklat', 'Kuning', 'Beige', 'Biru', 'Hitam'],
  },
  Kayu: {
    label: 'Asas 4 dan 9',
    elemen: 'Kayu',
    wow: ['Coklat', 'Kuning', 'Beige'],
    energi: ['Biru', 'Hitam'],
    stabil: ['Hijau'],
    lemah: ['Merah', 'Ungu', 'Oren', 'Pink', 'Putih', 'Emas', 'Silver'],
  },
  Tanah: {
    label: 'Asas 5',
    elemen: 'Tanah',
    wow: ['Biru', 'Hitam'],
    energi: ['Merah', 'Ungu', 'Oren', 'Pink'],
    stabil: ['Coklat', 'Kuning', 'Beige'],
    lemah: ['Putih', 'Emas', 'Silver', 'Hijau'],
  },
};

export const WARNA_HEX: Record<string, string> = {
  Hijau: '#16A34A',
  Coklat: '#7C4D2B',
  Kuning: '#EAB308',
  Beige: '#D8C3A5',
  Putih: '#F8FAFC',
  Emas: '#D4AF37',
  Silver: '#94A3B8',
  Biru: '#2563EB',
  Hitam: '#0F172A',
  Merah: '#DC2626',
  Ungu: '#7C3AED',
  Oren: '#EA580C',
  Pink: '#EC4899',
  Turquoise: '#0D9488',
  'Merah Hati': '#7F1D1D',
};

export const WARNA_HARIAN: WarnaHarianEntry[] = [
  {
    hari: 'Isnin',
    warna: 'Putih',
    swatch: ['#F8FAFC'],
    tema: 'Kesucian Rohani',
    psikologi: 'Melambangkan ketenangan, keheningan dan kesucian serta membantu meredakan stres.',
    panduan: 'Sesuai untuk mesyuarat dan merancang jadual sepanjang minggu.',
  },
  {
    hari: 'Selasa',
    warna: 'Pink / Ungu',
    swatch: ['#EC4899', '#7C3AED'],
    tema: 'Kasih Sayang & Tumpuan',
    psikologi: 'Warna terapi yang melembutkan emosi dan memupuk kasih sayang dalam perhubungan.',
    panduan: 'Sesuai untuk operasi kerja harian dan menyelesaikan tugasan dalaman.',
  },
  {
    hari: 'Rabu',
    warna: 'Biru',
    swatch: ['#2563EB'],
    tema: 'Perhubungan & Komunikasi',
    psikologi: 'Warna komunikasi, meluahkan idea serta memberi ketenangan semasa berbincang.',
    panduan: 'Sangat sesuai untuk janji temu, rundingan dan memuktamadkan persetujuan.',
  },
  {
    hari: 'Khamis',
    warna: 'Kuning / Oren',
    swatch: ['#EAB308', '#EA580C'],
    tema: 'Pemikiran & Tenaga',
    psikologi: 'Kuning merangsang kreativiti dan oren memacu semangat serta cita-cita.',
    panduan: 'Baik untuk menyelesaikan urusan tertangguh dan menutup rundingan.',
  },
  {
    hari: 'Jumaat',
    warna: 'Hijau / Turquoise',
    swatch: ['#16A34A', '#0D9488'],
    tema: 'Keseimbangan',
    psikologi: 'Warna ilmu, fakta dan kehidupan yang menyuburkan muhasabah diri.',
    panduan: 'Hari terbaik untuk semakan pencapaian mingguan dan muhasabah diri.',
  },
  {
    hari: 'Sabtu',
    warna: 'Merah / Merah Hati',
    swatch: ['#DC2626', '#7F1D1D'],
    tema: 'Keberanian & Semangat',
    psikologi: 'Warna bertindak, aktif dan bersemangat untuk memulakan sesuatu.',
    panduan: 'Sesuai untuk mencuba ilmu baharu dan meluangkan masa bersama keluarga.',
  },
  {
    hari: 'Ahad',
    warna: 'Hitam',
    swatch: ['#0F172A'],
    tema: 'Gabungan & Istirehat',
    psikologi: 'Melambangkan keteguhan, keyakinan dan ruang mengumpulkan semula tenaga dalaman.',
    panduan: 'Waktu untuk berehat dan merancang hala tuju minggu hadapan.',
  },
];

export const STATUS_WANG_R: Record<3 | 6 | 9, StatusWangEntry> = {
  3: {
    angka: 3,
    tajuk: 'Amalan Kebajikan & Keluar Tanpa Batasan',
    status: 'Perlu Kawalan Simpanan',
    huraian: 'Rezeki pendapatan mungkin baik tetapi wang mudah keluar tanpa batasan kerana sifat suka berbelanja untuk orang lain. Sangat cenderung dengan kerja kebajikan, sumbangan dan yayasan.',
    tahunan: 'Biasanya wang keluar banyak pada tahun ini disebabkan perbelanjaan besar atau sumbangan.',
  },
  6: {
    angka: 6,
    tajuk: 'Magnet Duit & Pandai Menyimpan',
    status: 'Potensi Simpanan Baik',
    huraian: 'Potensi menyimpan dan mengurus kewangan adalah baik serta sesuai menjaga amanah wang. Namun tetap perlu berhati-hati dengan risiko penipuan kewangan atau jenayah kolar putih.',
    tahunan: 'Biasanya rezeki baik; sangat digalakkan mengukuhkan simpanan untuk masa depan.',
  },
  9: {
    angka: 9,
    tajuk: 'Boros & Suka Membeli Barang',
    status: 'Kawal Nafsu Membeli',
    huraian: 'Pendapatan mungkin baik atau sederhana, tetapi wang mudah dibelanjakan tanpa batasan kerana keinginan membeli barang yang tinggi. Salurkan kepada aset sebenar dan disiplin bajet.',
    tahunan: 'Rezeki baik namun wang mudah digunakan untuk membeli barang; pastikan ada simpanan tunai.',
  },
};

export const KEKUATAN_KEWANGAN_DATA: KekuatanKewanganEntry[] = [
  {
    kumpulan: '666 / 669 / 966',
    kod: ['666', '669', '966'],
    tafsiran: 'Potensi sangat bagus mendapat rezeki dan menyimpan rezeki.',
    jenis: 'kukuh',
  },
  {
    kumpulan: '696 / 996 / 699',
    kod: ['696', '996', '699'],
    tafsiran: 'Potensi bagus mendapat rezeki tetapi suka berbelanja membeli barang.',
    jenis: 'sederhana',
  },
  {
    kumpulan: '639 / 936 / 633 / 336',
    kod: ['639', '936', '633', '336'],
    tafsiran: 'Mendapat rezeki tetapi cepat keluar untuk berbelanja atau memberi kepada orang lain.',
    jenis: 'sederhana',
  },
  {
    kumpulan: '999',
    kod: ['999'],
    tafsiran: 'Mendapat rezeki tetapi cepat ditukarkan kepada pembelian aset.',
    jenis: 'kukuh',
  },
  {
    kumpulan: '333',
    kod: ['333'],
    tafsiran: 'Sukar menyimpan kerana cenderung berdepan perbelanjaan besar; utamakan tabung kecemasan.',
    jenis: 'waspada',
  },
];

export const KITARAN_TAHUNAN_DATA: Record<number, KitaranTahunanEntry> = {
  1: { nombor: 1, kataKunci: 'Perit', status: 'Keperitan penuh dugaan dan aliran wang yang mencabar.', nasihat: 'Rancang perbelanjaan secara ketat dan kuatkan kesabaran.' },
  2: { nombor: 2, kataKunci: 'Sosial', status: 'Sosial. Peluang rezeki datang daripada jaringan kenalan.', nasihat: 'Perbanyakkan komunikasi, kolaborasi dan jaga hubungan baik.' },
  3: { nombor: 3, kataKunci: 'Keliru', status: 'Keliru, buntu dan mudah resah dalam memilih arah.', nasihat: 'Elak keputusan terburu-buru; dapatkan nasihat mentor dipercayai.' },
  4: { nombor: 4, kataKunci: 'Belajar', status: 'Tahun mempelajari pengajaran baharu dan mengukuhkan asas ilmu.', nasihat: 'Melabur pada kemahiran dan perancangan jangka panjang.' },
  5: { nombor: 5, kataKunci: 'Halangan', status: 'Banyak halangan dan perubahan, namun rezeki tetap terbuka.', nasihat: 'Kekal fleksibel, jangan keras kepala dan utamakan ketenangan.' },
  6: { nombor: 6, kataKunci: 'Rezeki', status: 'Rezeki berhasil dan fokus terhadap perihal keluarga.', nasihat: 'Manfaatkan peluang kewangan dan utamakan simpanan.' },
  7: { nombor: 7, kataKunci: 'Hilang', status: 'Waspada kehilangan yang menjejaskan wang; kesedaran rohani meningkat.', nasihat: 'Kuatkan amalan rohani dan hargai peranan penyokong.' },
  8: { nombor: 8, kataKunci: 'Tekanan', status: 'Tertekan dengan tanggungjawab tetapi ada rezeki yang baik.', nasihat: 'Urus masa, delegasi tugasan dan jaga kesihatan.' },
  9: { nombor: 9, kataKunci: 'Tawaran', status: 'Peluang kejayaan dan tawaran terbuka luas.', nasihat: 'Saring setiap peluang dengan teliti dan fokus pada yang paling bernilai.' },
};

export const RUMAH_DATA: Record<number, RumahEntry> = {
  1: { nombor: 1, ringkas: 'Kemas & Berdikari', huraian: 'Biasanya rumah kemas, banyak barangan besi, penghuni kerap berada di luar atau bersendirian dan tugasan rumah cenderung dipikul oleh seorang ahli sahaja.' },
  2: { nombor: 2, ringkas: 'Sejuk & Harmoni Suara', huraian: 'Rumah terasa sejuk dan sesuai untuk keintiman keluarga serta aktiviti mengaji, kelas atau nyanyian. Beri perhatian kepada penyelenggaraan paip atau kebocoran air.' },
  3: { nombor: 3, ringkas: 'Aktif & Masakan', huraian: 'Rumah meriah dengan aktiviti memasak dan ahli keluarga yang aktif bersukan. Semak pendawaian elektrik secara berkala dan urus pinjaman dengan bijaksana.' },
  4: { nombor: 4, ringkas: 'Rumah Ilmu', huraian: 'Rumah yang subur dengan aktiviti pembelajaran, dokumentari, kajian dan kreativiti. Melahirkan suasana anak-anak yang gemar menuntut ilmu.' },
  5: { nombor: 5, ringkas: 'Perubahan Kerap (Disaran Tampal)', huraian: 'Dalam rujukan Metafizik, rumah Asas 5 sering dikaitkan dengan perubahan kerap, susun atur yang bertukar dan kurang ketenangan. Disarankan menambah angka tampalan kepada Asas 7.' },
  6: { nombor: 6, ringkas: 'Indah & Hiburan', huraian: 'Rumah yang kemas, cantik dan banyak aktiviti hiburan atau berhias. Seimbangkan dengan amalan kerohanian dan semak keselamatan elektrik.' },
  7: { nombor: 7, ringkas: 'Paling Harmoni (Disaran)', huraian: 'Rumah yang harmoni untuk berkeluarga, sesuai bagi aktiviti makan berjemaah, solat dan kenduri. Jaga sistem saliran air dan kesihatan ahli keluarga.' },
  8: { nombor: 8, ringkas: 'Rumah Usahawan', huraian: 'Rumah golongan rajin, bertanggungjawab dan berorientasikan perniagaan. Penghuni kerap aktif di luar; kawal nada perbualan supaya suasana kekal tenang.' },
  9: { nombor: 9, ringkas: 'Ceria & Banyak Barang', huraian: 'Rumah ceria, gemar melancong dan memborong. Elakkan mengumpul barang atau perabot rosak secara berlebihan supaya ruang kekal lapang.' },
};

// Tampalan Rumah ke Asas 7 (ms. 129)
export const TAMPAL_RUMAH_KE_7: Record<number, string> = {
  1: '69',
  2: '59',
  3: '49',
  4: '39',
  5: '29',
  6: '19',
  7: '0 (Sudah Asas 7)',
  8: '89',
  9: '79',
};

// Tampalan Kereta ke Asas 8 (ms. 140)
export const TAMPAL_KERETA_KE_8: Record<number, string> = {
  1: '79',
  2: '69',
  3: '59',
  4: '49',
  5: '39',
  6: '29',
  7: '19',
  8: '0 (Sudah Asas 8)',
  9: '89',
};

export const PLAT_DIELAKKAN = ['00', '88', '68', '55', '75', '750', '570'];
export const PLAT_HUJUNG_TUNGGAL_DIELAKKAN = ['1', '2', '3', '4', '5'];

export const TELEFON_HUJUNG_BAIK = ['7699', '2769', '6969', '6669', '9666'];

export const DOMPET_TIPS: string[] = [
  'Pilih warna dompet yang serasi dengan kekayaan seperti emas, coklat atau merah.',
  'Gunakan dompet panjang yang tegap supaya wang kertas tidak berlipat.',
  'Susun wang kertas mengikut nilai dari kecil ke besar dengan kemas.',
  'Kira ruang (slot) dompet supaya teratur dan elakkan dompet koyak atau berlubang.',
  'Asingkan resit dan sampah daripada ruang wang kertas supaya dompet sentiasa bersih.',
  'Elakkan meletakkan dompet di poket belakang seluar demi keselamatan dan keselesaan.',
  'Mulakan hari dengan bersedekah dan mengamalkan tabiat pengurusan kewangan yang bersyukur.',
  'Simpan sedikit simpanan bernilai seperti sekeping emas kecil sebagai simbol disiplin menyimpan.',
];
