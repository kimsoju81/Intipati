import { MATRIX_DESTINY_BOOK } from '../data/library/matrixDestiny';
import { METAFIZIK_BOOK } from '../data/library/metafizik';
import { PATI_RAHSIA_BOOK } from '../data/library/patiRahsia';
import { PRIMBON_BOOK } from '../data/library/primbonAdammakna';
import { ZODIAK_BOOK } from '../data/library/zodiak';
import type {
  ChapterStatus,
  LibraryBook,
  LibraryChapter,
} from '../data/library/types';

export type { ChapterStatus, LibraryBook, LibraryChapter };

export function getLibraryBooks(): LibraryBook[] {
  return [
    METAFIZIK_BOOK,
    PRIMBON_BOOK,
    MATRIX_DESTINY_BOOK,
    PATI_RAHSIA_BOOK,
    ZODIAK_BOOK,
  ];
}
