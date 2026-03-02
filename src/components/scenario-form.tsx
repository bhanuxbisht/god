"use client";

import { FormEvent, useMemo, useState } from "react";

import type { FieldArea, VerseContext } from "@/lib/types";

type ScenarioResponse = {
  focus: string;
  mindset: string;
  actionPlan: string[];
  reflectionQuestion: string;
  caution: string;
};

const fieldLabels: Record<FieldArea, string> = {
  career: "Career",
  business: "Business",
  relationships: "Relationships",
  health: "Health",
  studies: "Studies",
  spirituality: "Spirituality",
  leadership: "Leadership",
  finance: "Finance"
};

export function ScenarioForm({ verse }: { verse: VerseContext }) {
  const [field, setField] = useState<FieldArea>("career");
  const [problem, setProblem] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [output, setOutput] = useState<ScenarioResponse | null>(null);

  const canSubmit = useMemo(() => problem.trim().length >= 12 && !loading, [loading, problem]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/scenario", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          field,
          problem,
          verse
        })
      });

      if (!response.ok) {
        const body = (await response.json()) as { error?: string };
        throw new Error(body.error ?? "Unable to generate guidance right now.");
      }

      const body = (await response.json()) as ScenarioResponse;
      setOutput(body);
    } catch (submissionError) {
      setOutput(null);
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "Unable to generate guidance right now."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="card spacing-md">
      <div className="section-header">
        <h3>Apply This Shlok To My Current Situation</h3>
        <p>
          Choose your field and describe your current challenge. You will receive a practical, dharma-aligned
          action path.
        </p>
      </div>
      <form className="scenario-form" onSubmit={handleSubmit}>
        <label htmlFor="field">Choose field</label>
        <select
          id="field"
          name="field"
          value={field}
          onChange={(event) => setField(event.target.value as FieldArea)}
        >
          {Object.entries(fieldLabels).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>

        <label htmlFor="problem">Describe your current problem</label>
        <textarea
          id="problem"
          name="problem"
          placeholder="Example: I am under pressure at work and I keep reacting emotionally in meetings."
          maxLength={600}
          minLength={12}
          required
          value={problem}
          onChange={(event) => setProblem(event.target.value)}
        />

        <button className="button" disabled={!canSubmit} type="submit">
          {loading ? "Generating Guidance..." : "Generate Guidance"}
        </button>
      </form>

      {error ? <p className="error">{error}</p> : null}

      {output ? (
        <article className="guidance spacing-sm">
          <p>
            <strong>Focus:</strong> {output.focus}
          </p>
          <p>
            <strong>Mindset:</strong> {output.mindset}
          </p>
          <div>
            <strong>Action Plan:</strong>
            <ol>
              {output.actionPlan.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
          <p>
            <strong>Reflection:</strong> {output.reflectionQuestion}
          </p>
          <p className="caution">{output.caution}</p>
        </article>
      ) : null}
    </section>
  );
}
