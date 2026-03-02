import type { FieldArea, VerseContext } from "@/lib/types";

export type ScenarioInput = {
  field: FieldArea;
  problem: string;
  verse: VerseContext;
};

export type ScenarioOutput = {
  focus: string;
  mindset: string;
  actionPlan: string[];
  reflectionQuestion: string;
  caution: string;
};

const fieldFocus: Record<FieldArea, string> = {
  career: "values-aligned work and stable execution",
  business: "ethical decision-making under uncertainty",
  relationships: "communication with empathy and boundaries",
  health: "discipline and consistency in healing habits",
  studies: "attention, repetition, and exam calmness",
  spirituality: "steady practice and inner surrender",
  leadership: "responsibility with humility",
  finance: "prudence, clarity, and long-term discipline"
};

export const allowedFields = new Set(Object.keys(fieldFocus));

export function sanitizeProblem(input: string): string {
  return input.replace(/[\u0000-\u001F\u007F<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 550);
}

export function makeScenarioGuidance(input: ScenarioInput): ScenarioOutput {
  const problem = sanitizeProblem(input.problem);
  const verseAnchor = `${input.verse.scriptureName} ${input.verse.chapterNumber}.${input.verse.verseNumber}`;
  const meaning = input.verse.meaningEn.replace(/\s+/g, " ").trim();
  const note = input.verse.noteEn.replace(/\s+/g, " ").trim();

  return {
    focus: `For ${input.field}, this verse points to ${fieldFocus[input.field]}.`,
    mindset: `Anchor in ${verseAnchor}: ${meaning.slice(0, 190)}${meaning.length > 190 ? "..." : ""}`,
    actionPlan: [
      `Name the problem in one line: "${problem.slice(0, 110)}${problem.length > 110 ? "..." : ""}"`,
      "Separate what is in your control from what is not.",
      `Take one 24-hour action based on this teaching: ${note.slice(0, 170)}${note.length > 170 ? "..." : ""}`,
      "Review outcome tonight and adjust tomorrow without self-blame."
    ],
    reflectionQuestion:
      "If ego and fear were not driving this decision, what dharma-aligned action would you choose right now?",
    caution:
      "Spiritual guidance supports clarity, but it does not replace professional legal, medical, or financial advice."
  };
}
