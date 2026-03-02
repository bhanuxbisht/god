import Link from "next/link";
import { notFound } from "next/navigation";

import { getChapter, getScriptureById } from "@/lib/content";

type Params = {
  scriptureId: string;
  chapterNumber: string;
};

function short(text: string, max = 180): string {
  const cleaned = text.replace(/\s+/g, " ").trim();
  if (cleaned.length <= max) {
    return cleaned;
  }
  return `${cleaned.slice(0, max - 1)}...`;
}

export default async function ChapterPage({ params }: { params: Promise<Params> }) {
  const { scriptureId, chapterNumber } = await params;
  const chapterNo = Number(chapterNumber);
  if (!Number.isInteger(chapterNo) || chapterNo < 1) {
    notFound();
  }

  const [scripture, chapter] = await Promise.all([
    getScriptureById(scriptureId),
    getChapter(scriptureId, chapterNo)
  ]);

  if (!scripture || !chapter) {
    notFound();
  }

  return (
    <div className="content-grid">
      <section className="card spacing-md">
        <p className="kicker">{scripture.scripture.name}</p>
        <h1>
          Chapter {chapter.number}: {chapter.title_english}
        </h1>
        <p className="sanskrit">{chapter.title_sanskrit}</p>
        <p>{chapter.theme}</p>
      </section>

      <section className="card spacing-md">
        <div className="section-header">
          <h2>Shlok List</h2>
          <p>Tap any verse for full meaning, FAQ, scenario guidance, and audio (where available).</p>
        </div>
        <div className="verse-list">
          {chapter.verses.map((verse) => {
            const en = verse.translations.find((entry) => entry.language_code === "en");
            return (
              <article className="verse-row" key={verse.number}>
                <p className="badge">Verse {chapter.number}.{verse.number}</p>
                <p className="sanskrit">{short(verse.sanskrit, 220)}</p>
                <p>{short(en?.simple_meaning ?? "Meaning will be added soon.", 220)}</p>
                <Link
                  className="inline-link"
                  href={`/scripture/${scriptureId}/chapter/${chapter.number}/verse/${verse.number}`}
                >
                  Read with guidance
                </Link>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
