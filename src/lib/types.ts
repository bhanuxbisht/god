export type Translation = {
  language_code: string;
  simple_meaning: string;
  philosophical_note: string;
};

export type Verse = {
  number: number;
  sanskrit: string;
  transliteration: string;
  translations: Translation[];
};

export type Chapter = {
  number: number;
  title_sanskrit: string;
  title_english: string;
  theme: string;
  verses: Verse[];
};

export type Scripture = {
  id: string;
  name: string;
  tradition: string;
  description: string;
};

export type ScriptureSeed = {
  scripture: Scripture;
  chapters: Chapter[];
};

export type VerseContext = {
  scriptureId: string;
  scriptureName: string;
  chapterNumber: number;
  verseNumber: number;
  meaningEn: string;
  noteEn: string;
};

export type FieldArea =
  | "career"
  | "business"
  | "relationships"
  | "health"
  | "studies"
  | "spirituality"
  | "leadership"
  | "finance";

export const FIELD_AREAS: FieldArea[] = [
  "career",
  "business",
  "relationships",
  "health",
  "studies",
  "spirituality",
  "leadership",
  "finance"
];
