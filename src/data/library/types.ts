export type ChapterStatus = 'lengkap' | 'perlu_semakan_manual';

export interface LibraryChapter {
  id: string;
  number: number;
  title: string;
  arabicText?: string; // Khusus untuk Pati Rahsia / petikan Arab asal (dir="rtl")
  content: string; // Teks bacaan penuh dalam Bahasa Melayu (format perenggan/poin)
  keyTakeaways?: string[]; // Isi penting / jadual rujukan
  status: ChapterStatus;
}

export interface LibraryBook {
  id: 'metafizik' | 'primbon' | 'matrix' | 'pati' | 'zodiak';
  tajuk: string;
  pengarang: string;
  sumber: string;
  jumlahHalaman?: number;
  ringkasan: string;
  aksen: 'lavender' | 'sage' | 'peach' | 'slate' | 'rose';
  bab: LibraryChapter[];
}
