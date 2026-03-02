import Link from "next/link";

import { getAllScriptures } from "@/lib/content";

export default async function HomePage() {
  const scriptures = await getAllScriptures();

  return (
    <div className="content-grid">
      <section className="hero card">
        <p className="kicker">Shrimad Platform</p>
        <h1>Read, listen, and apply every shlok in real life.</h1>
        <p>
          Calm scripture experience for Bhagavad Gita and other Hindu stories. Every shlok includes meaning,
          practical insight, FAQ, and guided scenario reflection.
        </p>
        <div className="hero-actions">
          <Link className="button" href="/scripture/gita">
            Start Bhagavad Gita
          </Link>
          <Link className="button secondary" href="/chat">
            Try Krishna Chat (Beta)
          </Link>
        </div>
      </section>

      <section className="card spacing-md">
        <div className="section-header">
          <h2>Scripture Library</h2>
          <p>Built for clean reading, verse depth, and multilingual spiritual learning.</p>
        </div>
        <div className="scripture-grid">
          {scriptures.map((item) => {
            const totalVerses = item.chapters.reduce((total, chapter) => total + chapter.verses.length, 0);
            return (
              <article className="scripture-card" key={item.scripture.id}>
                <h3>{item.scripture.name}</h3>
                <p>{item.scripture.description}</p>
                <p className="muted">
                  {item.chapters.length} chapters • {totalVerses} verses
                </p>
                <Link className="inline-link" href={`/scripture/${item.scripture.id}`}>
                  Explore now
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="card spacing-md">
        <div className="section-header">
          <h2>Built For Scale + Revenue</h2>
          <p>Startup-ready foundation with modular content and API-first growth path.</p>
        </div>
        <ul className="check-list">
          <li>Static scripture data + CDN audio delivery for high read traffic.</li>
          <li>Clean API layer ready for premium features and personalization.</li>
          <li>Future-ready modules: Krishna Chat, learning tracks, and subscription offerings.</li>
        </ul>
      </section>
    </div>
  );
}
