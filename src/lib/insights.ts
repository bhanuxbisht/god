import type { Verse } from "@/lib/types";

export type FaqItem = {
  question: string;
  answer: string;
};

function compact(text: string, max = 280): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= max) {
    return normalized;
  }
  return `${normalized.slice(0, max - 1)}...`;
}

export function getPracticalInsight(verse: Verse): string {
  const en = verse.translations.find((translation) => translation.language_code === "en");
  if (!en) {
    return "Bring this verse into action through one sincere, dharma-aligned step today.";
  }

  const meaning = compact(en.simple_meaning, 220);
  const note = compact(en.philosophical_note, 220);
  return `${meaning} In practice: ${note}`;
}

export function buildVerseFaq(verse: Verse): FaqItem[] {
  const en = verse.translations.find((translation) => translation.language_code === "en");
  const primary = en?.simple_meaning ?? "Live this verse with clarity, discipline, and compassion.";
  const note = en?.philosophical_note ?? "Apply one ethical action in your current situation.";
  const action = compact(note, 230);

  return [
    {
      question: "Where can I apply this in daily life?",
      answer: `${compact(primary, 260)} Focus first on one decision you are making this week.`
    },
    {
      question: "What should I do when I am confused?",
      answer: `${action} Pause, observe your motive, then choose the action that serves duty over ego.`
    },
    {
      question: "How do I practice this verse consistently?",
      answer:
        "Choose a small daily ritual: read this verse, note one lesson in a journal, and take one practical step before the day ends."
    }
  ];
}
