import patiRaw from '../patiRahsia.json';
import patiChaptersRaw from './patiRahsiaChapters.json';
import type { LibraryBook, LibraryChapter } from './types';

const chapters = patiChaptersRaw as LibraryChapter[];

export const PATI_RAHSIA_BOOK: LibraryBook = {
  id: 'pati',
  tajuk: 'Kitab Pati Rahsia',
  pengarang: patiRaw.metadata.pengarang,
  sumber: patiRaw.metadata.sumber,
  jumlahHalaman: 199,
  ringkasan:
    'Teks penuh 199 halaman Kitab Pati Rahsia (1363H / disahkan 1946) disusun dalam 18 bab: mukadimah & amaran penyunting, Basmalah, surah pilihan, hizib, ilmu nafas, hari cahaya, bintang tujuh, buruj, abjad Hijaiyah & Jawi, rahsia 28 huruf, wafak, rasi dan penutup.',
  aksen: 'slate',
  bab: chapters,
};
