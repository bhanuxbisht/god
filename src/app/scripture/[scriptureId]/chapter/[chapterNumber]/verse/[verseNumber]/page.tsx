import Link from "next/link";
import { notFound } from "next/navigation";

import { ScenarioForm } from "@/components/scenario-form";
import { VerseAudioPlayer } from "@/components/verse-audio-player";
import { VerseFaq } from "@/components/verse-faq";
import { getVerseAudio } from "@/lib/audio";
import { getChapter, getScriptureById, getVerse } from "@/lib/content";
import { buildVerseFaq, getPracticalInsight } from "@/lib/insights";

type Params = {
  scriptureId: string;
  chapterNumber: string;
  verseNumber: string;
};

export default async function VersePage({ params }: { params: Promise<Params> }) {
  const { scriptureId, chapterNumber, verseNumber } = await params;
  const chapterNo = Number(chapterNumber);
  const verseNo = Number(verseNumber);

  if (!Number.isInteger(chapterNo) || !Number.isInteger(verseNo) || chapterNo < 1 || verseNo < 1) {
    notFound();
  }

  const [scripture, chapter, verse, audio] = await Promise.all([
    getScriptureById(scriptureId),
    getChapter(scriptureId, chapterNo),
    getVerse(scriptureId, chapterNo, verseNo),
    getVerseAudio(scriptureId, chapterNo, verseNo)
  ]);

  if (!scripture || !chapter || !verse) {
    notFound();
  }

  const currentIndex = chapter.verses.findIndex((item) => item.number === verse.number);
  const previous = currentIndex > 0 ? chapter.verses[currentIndex - 1] : null;
  const next = currentIndex >= 0 && currentIndex < chapter.verses.length - 1 ? chapter.verses[currentIndex + 1] : null;

  const en = verse.translations.find((entry) => entry.language_code === "en");
  const hi = verse.translations.find((entry) => entry.language_code === "hi");
  const practicalInsight = getPracticalInsight(verse);
  const faq = buildVerseFaq(verse);

  const verseContext = {
    scriptureId: scripture.scripture.id,
    scriptureName: scripture.scripture.name,
    chapterNumber: chapter.number,
    verseNumber: verse.number,
    meaningEn: en?.simple_meaning ?? "",
    noteEn: en?.philosophical_note ?? ""
  };

  return (
    <div className="content-grid">
      <section className="card spacing-md">
        <div className="verse-meta">
          <p className="kicker">{scripture.scripture.name}</p>
          <h1>
            Shlok {chapter.number}.{verse.number}
          </h1>
          <p className="muted">
            Chapter {chapter.number}: {chapter.title_english}
          </p>
        </div>
        <blockquote className="verse-text sanskrit">{verse.sanskrit}</blockquote>
        <p className="transliteration">{verse.transliteration}</p>
        <div className="translation-grid">
          <article>
            <h3>Meaning (English)</h3>
            <p>{en?.simple_meaning ?? "English meaning coming soon."}</p>
          </article>
          <article>
            <h3>Meaning (Hindi)</h3>
            <p className="sanskrit">{hi?.simple_meaning ?? "Hindi meaning coming soon."}</p>
          </article>
        </div>
      </section>

      <section className="card spacing-md">
        <div className="section-header">
          <h2>Real-Life Meaning</h2>
          <p>What Krishna is conveying through this shlok in practical terms.</p>
        </div>
        <p>{practicalInsight}</p>
      </section>

      <VerseAudioPlayer audio={audio} />

      <VerseFaq items={faq} />

      <ScenarioForm verse={verseContext} />

      <section className="card nav-card">
        {previous ? (
          <Link href={`/scripture/${scriptureId}/chapter/${chapter.number}/verse/${previous.number}`}>
            ← Previous ({chapter.number}.{previous.number})
          </Link>
        ) : (
          <span className="muted">No previous verse</span>
        )}

        <Link href={`/scripture/${scriptureId}/chapter/${chapter.number}`}>Back to chapter</Link>

        {next ? (
          <Link href={`/scripture/${scriptureId}/chapter/${chapter.number}/verse/${next.number}`}>
            Next ({chapter.number}.{next.number}) →
          </Link>
        ) : (
          <span className="muted">No next verse</span>
        )}
      </section>
    </div>
  );
}
