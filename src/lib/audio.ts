import { cache } from "react";
import { readdir } from "node:fs/promises";
import path from "node:path";

export type VerseAudio = {
  recitationUrl: string | null;
  explanationUrl: string | null;
};

const recitationDir = path.join(process.cwd(), "public", "audio", "recitation");
const explanationDir = path.join(process.cwd(), "public", "audio", "explanation");

const listAudioFiles = cache(async () => {
  const [recitationFiles, explanationFiles] = await Promise.all([
    readdir(recitationDir),
    readdir(explanationDir)
  ]);

  return {
    recitations: new Set(recitationFiles),
    explanations: new Set(explanationFiles)
  };
});

export async function getVerseAudio(
  scriptureId: string,
  chapterNumber: number,
  verseNumber: number
): Promise<VerseAudio> {
  if (scriptureId !== "gita") {
    return { recitationUrl: null, explanationUrl: null };
  }

  const { recitations, explanations } = await listAudioFiles();

  const recitationName = `gita_${chapterNumber}_${verseNumber}.mp3`;
  const explanationName = `gita_${chapterNumber}_${verseNumber}_explanation.mp3`;

  return {
    recitationUrl: recitations.has(recitationName) ? `/audio/recitation/${recitationName}` : null,
    explanationUrl: explanations.has(explanationName)
      ? `/audio/explanation/${explanationName}`
      : null
  };
}
