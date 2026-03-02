import { cache } from "react";
import { readFile } from "node:fs/promises";
import path from "node:path";

import type { Chapter, ScriptureSeed, Verse } from "@/lib/types";

const DATA_MAP = {
  gita: "gita_seed.json",
  "hanuman-chalisa": "hanuman_chalisa_seed.json"
} as const;

type ScriptureId = keyof typeof DATA_MAP;

const dataDir = path.join(process.cwd(), "public", "data");

const loadScripture = cache(async (scriptureId: ScriptureId): Promise<ScriptureSeed> => {
  const filename = DATA_MAP[scriptureId];
  const raw = await readFile(path.join(dataDir, filename), "utf8");
  const safeJson = raw.charCodeAt(0) === 0xfeff ? raw.slice(1) : raw;
  return JSON.parse(safeJson) as ScriptureSeed;
});

export const getAllScriptures = cache(async (): Promise<ScriptureSeed[]> => {
  return Promise.all((Object.keys(DATA_MAP) as ScriptureId[]).map((key) => loadScripture(key)));
});

export async function getScriptureById(scriptureId: string): Promise<ScriptureSeed | null> {
  if (!(scriptureId in DATA_MAP)) {
    return null;
  }
  return loadScripture(scriptureId as ScriptureId);
}

export async function getChapter(
  scriptureId: string,
  chapterNumber: number
): Promise<Chapter | null> {
  const scripture = await getScriptureById(scriptureId);
  if (!scripture) {
    return null;
  }

  return scripture.chapters.find((chapter) => chapter.number === chapterNumber) ?? null;
}

export async function getVerse(
  scriptureId: string,
  chapterNumber: number,
  verseNumber: number
): Promise<Verse | null> {
  const chapter = await getChapter(scriptureId, chapterNumber);
  if (!chapter) {
    return null;
  }

  return chapter.verses.find((verse) => verse.number === verseNumber) ?? null;
}

export async function searchVerses(scriptureId: string, query: string): Promise<Verse[]> {
  const cleaned = query.trim().toLowerCase();
  if (!cleaned) {
    return [];
  }

  const scripture = await getScriptureById(scriptureId);
  if (!scripture) {
    return [];
  }

  const results: Verse[] = [];
  for (const chapter of scripture.chapters) {
    for (const verse of chapter.verses) {
      const en = verse.translations.find((item) => item.language_code === "en");
      const sourceText = [
        verse.sanskrit,
        verse.transliteration,
        en?.simple_meaning ?? "",
        en?.philosophical_note ?? ""
      ]
        .join(" ")
        .toLowerCase();

      if (sourceText.includes(cleaned)) {
        results.push(verse);
      }
    }
  }

  return results.slice(0, 30);
}
