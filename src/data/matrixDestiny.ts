import zonesJson from './matrixZones.json';
import arcana1_11 from './matrixArcana1_11.json';
import arcana12_22 from './matrixArcana12_22.json';

export interface MatrixZoneInfo {
  nama: string;
  penerangan: string;
}

export interface ArcanaEntry {
  nombor: number;
  nama_melayu: string;
  nama_asal: string;
  kata_kunci: string;
  tenaga_positif: string;
  tenaga_negatif: string;
  kewangan_dan_kerjaya: string;
  hubungan: string;
  tugasan_karmik: string;
}

export interface KarmicTailProgram {
  kod: string;
  nama: string;
  penerangan: string;
}

export const MATRIX_DESTINY_DATA = {
  metadata: zonesJson.metadata,
  zon_matriks: zonesJson.zon_matriks as Record<string, MatrixZoneInfo>,
  destinasi_penerangan: zonesJson.destinasi_penerangan,
  arcana_22: [...arcana1_11, ...arcana12_22] as ArcanaEntry[],
};

export const ARCANA_BY_NUMBER: Record<number, ArcanaEntry> = Object.fromEntries(
  MATRIX_DESTINY_DATA.arcana_22.map((a) => [a.nombor, a]),
);

// 26 Program Ekor Karma (D-M-T) diterjemah dari Bab IV ms. 353–363
export const KARMIC_TAIL_PROGRAMS: Record<string, KarmicTailProgram> = {
  '9-12-3': { kod: '9-12-3', nama: 'Kesepian', penerangan: 'Belajar menghargai nilai diri sendiri tanpa bergantung sepenuhnya pada pasangan dan elakkan mengasingkan diri.' },
  '3-13-10': { kod: '3-13-10', nama: 'Penghargaan Nyawa', penerangan: 'Ujian untuk mensyukuri setiap peluang hidup dan bangkit semula setiap kali menghadapi kehilangan.' },
  '3-22-19': { kod: '3-22-19', nama: 'Kematangan Diri', penerangan: 'Menuntut kematangan dalam membuat keputusan dewasa serta memikul tanggungjawab dengan penuh kesungguhan.' },
  '3-7-22': { kod: '3-7-22', nama: 'Pembebasan', penerangan: 'Membebaskan diri daripada kongkongan mental dan ketakutan untuk menjalani hidup yang bermakna.' },
  '6-14-8': { kod: '6-14-8', nama: 'Keseimbangan Kuasa', penerangan: 'Menyeimbangkan disiplin dan undang-undang dengan kehangatan emosi serta kepekaan terhadap perasaan.' },
  '6-17-11': { kod: '6-17-11', nama: 'Bakat Terpendam', penerangan: 'Berani mengenali dan mengembangkan bakat istimewa agar tidak terpendam begitu sahaja.' },
  '6-20-14': { kod: '6-20-14', nama: 'Kesederhanaan & Syukur', penerangan: 'Belajar menghargai setiap peluang yang dimiliki serta menyeimbangkan antara memberi dan menerima.' },
  '6-5-17': { kod: '6-5-17', nama: 'Merendah Diri', penerangan: 'Menghindari keangkuhan; gunakan kebolehan untuk berkhidmat dengan penuh rendah hati.' },
  '6-8-20': { kod: '6-8-20', nama: 'Penyatuan Keluarga', penerangan: 'Menjaga hubungan silaturahim dan membina suasana keluarga yang saling menyokong serta harmoni.' },
  '9-15-6': { kod: '9-15-6', nama: 'Kesetiaan Hati', penerangan: 'Membuat pilihan bijak dalam perhubungan dan mengutamakan cinta yang ikhlas serta bertanggungjawab.' },
  '9-3-21': { kod: '9-3-21', nama: 'Kawalan Dominasi', penerangan: 'Mengawal kecenderungan menguasai pihak yang lemah dan memilih jalan empati serta keadilan.' },
  '12-16-4': { kod: '12-16-4', nama: 'Kepimpinan Berhemah', penerangan: 'Memimpin dengan menghormati hak orang lain dan mengutamakan kepentingan bersama berbanding ego.' },
  '12-19-7': { kod: '12-19-7', nama: 'Pejuang Damai', penerangan: 'Mengelak mencari konflik yang tidak perlu dan memilih penyelesaian tenang serta konstruktif.' },
  '15-20-5': { kod: '15-20-5', nama: 'Pemberontak Keluarga', penerangan: 'Menyelesaikan ketegangan dengan keluarga secara matang sambil menghormati batas peribadi.' },
  '15-5-8': { kod: '15-5-8', nama: 'Kebenaran Tanpa Fanatik', penerangan: 'Menghindari sikap menghakimi secara melampau; belajar memaafkan dan menerima kepelbagaian.' },
  '15-8-11': { kod: '15-8-11', nama: 'Kawalan Amarah', penerangan: 'Menyalurkan tenaga kuat kepada perkara positif dan menjauhi keganasan atau tabiat memudaratkan.' },
  '18-6-6': { kod: '18-6-6', nama: 'Urusan Hati', penerangan: 'Mencari keikhlasan sebenar dalam cinta serta menyayangi diri sendiri sebelum mengharapkan perhatian luar.' },
  '18-9-9': { kod: '18-9-9', nama: 'Ilmu Rahsia', penerangan: 'Berani berkongsi ilmu yang bermanfaat dan tidak mengasingkan diri daripada masyarakat.' },
  '9-9-18': { kod: '9-9-18', nama: 'Keyakinan Menggunakan Bakat', penerangan: 'Mengatasi ketakutan membuat silap dan mula mengamalkan kemahiran yang dimiliki secara beretika.' },
  '9-18-9': { kod: '9-18-9', nama: 'Kebebasan Minda', penerangan: 'Menjaga jati diri daripada tekanan atau manipulasi luar sambil mempercayai gerak hati yang sihat.' },
  '18-3-12': { kod: '18-3-12', nama: 'Empati & Penjagaan', penerangan: 'Memupuk belas kasihan terhadap orang yang memerlukan serta menjaga kesihatan diri tanpa rasa cemas.' },
  '18-6-15': { kod: '18-6-15', nama: 'Gunakan Potensi Untuk Kebaikan', penerangan: 'Menyalurkan pengaruh dan daya tarikan untuk pembangunan diri serta kebaikan bersama.' },
  '21-10-7': { kod: '21-10-7', nama: 'Menghormati Sempadan', penerangan: 'Menghormati kebebasan dan pendapat orang lain tanpa memaksakan pandangan sendiri.' },
  '21-4-10': { kod: '21-4-10', nama: 'Keseimbangan Peranan', penerangan: 'Menemui jalan tengah antara tanggungjawab dan keinginan peribadi tanpa memikul beban berlebihan.' },
  '21-7-13': { kod: '21-7-13', nama: 'Melindungi Kehidupan', penerangan: 'Menyumbang kepada keselamatan, kesejahteraan dan pemulihan dalam kehidupan orang lain.' },
  '21-10-16': { kod: '21-10-16', nama: 'Pembimbing Jiwa', penerangan: 'Menjadi mentor yang membuka perspektif baharu kepada orang yang sedang mencari hala tuju.' },
};
