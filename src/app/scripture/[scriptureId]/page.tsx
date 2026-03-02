import Link from "next/link";
import { notFound } from "next/navigation";

import { getAllScriptures, getScriptureById } from "@/lib/content";

type Params = {
  scriptureId: string;
};

export async function generateStaticParams() {
  const scriptures = await getAllScriptures();
  return scriptures.map((item) => ({ scriptureId: item.scripture.id }));
}

export default async function ScripturePage({ params }: { params: Promise<Params> }) {
  const { scriptureId } = await params;
  const scripture = await getScriptureById(scriptureId);

  if (!scripture) {
    notFound();
  }

  const totalVerses = scripture.chapters.reduce((total, chapter) => total + chapter.verses.length, 0);

  return (
    <div className="content-grid">
      <section className="card spacing-md">
        <p className="kicker">{scripture.scripture.tradition}</p>
        <h1>{scripture.scripture.name}</h1>
        <p>{scripture.scripture.description}</p>
        <p className="muted">
          {scripture.chapters.length} chapters • {totalVerses} verses
        </p>
      </section>

      <section className="card spacing-md">
        <div className="section-header">
          <h2>Chapters</h2>
          <p>Pick a chapter to read verses, meanings, FAQs, and apply them to your life context.</p>
        </div>
        <div className="chapter-grid">
          {scripture.chapters.map((chapter) => (
            <article key={chapter.number} className="chapter-card">
              <p className="badge">Chapter {chapter.number}</p>
              <h3>{chapter.title_english}</h3>
              <p className="sanskrit">{chapter.title_sanskrit}</p>
              <p>{chapter.theme}</p>
              <p className="muted">{chapter.verses.length} verses</p>
              <Link
                className="inline-link"
                href={`/scripture/${scripture.scripture.id}/chapter/${chapter.number}`}
              >
                Open chapter
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
