import { NextResponse } from "next/server";

import { checkRateLimit, clientIpFromRequest } from "@/lib/rate-limit";
import { allowedFields, makeScenarioGuidance, sanitizeProblem } from "@/lib/scenario";
import type { FieldArea, VerseContext } from "@/lib/types";

type Body = {
  field?: string;
  problem?: string;
  verse?: VerseContext;
};

function isVerseContext(value: unknown): value is VerseContext {
  if (!value || typeof value !== "object") {
    return false;
  }

  const data = value as Record<string, unknown>;
  return (
    typeof data.scriptureId === "string" &&
    typeof data.scriptureName === "string" &&
    typeof data.chapterNumber === "number" &&
    typeof data.verseNumber === "number" &&
    typeof data.meaningEn === "string" &&
    typeof data.noteEn === "string"
  );
}

export async function POST(request: Request) {
  const ip = clientIpFromRequest(request);
  const rate = checkRateLimit(`scenario:${ip}`, 30, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  const body = (await request.json().catch(() => null)) as Body | null;

  if (!body) {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.field || !allowedFields.has(body.field)) {
    return NextResponse.json({ error: "Please select a valid field." }, { status: 400 });
  }

  if (!body.problem || typeof body.problem !== "string") {
    return NextResponse.json({ error: "Please describe your problem." }, { status: 400 });
  }

  const cleanedProblem = sanitizeProblem(body.problem);
  if (cleanedProblem.length < 12) {
    return NextResponse.json(
      { error: "Please provide at least 12 characters so guidance can be specific." },
      { status: 400 }
    );
  }

  if (!isVerseContext(body.verse)) {
    return NextResponse.json({ error: "Verse context is missing or invalid." }, { status: 400 });
  }

  const guidance = makeScenarioGuidance({
    field: body.field as FieldArea,
    problem: cleanedProblem,
    verse: body.verse
  });

  return NextResponse.json(guidance, { status: 200 });
}
