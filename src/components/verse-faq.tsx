import type { FaqItem } from "@/lib/insights";

export function VerseFaq({ items }: { items: FaqItem[] }) {
  return (
    <section className="card spacing-md">
      <div className="section-header">
        <h3>FAQ For This Shlok</h3>
        <p>Designed to translate scripture into practical life decisions.</p>
      </div>
      <div className="faq-list">
        {items.map((item) => (
          <details key={item.question} className="faq-item">
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
