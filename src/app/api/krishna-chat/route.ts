import { NextResponse } from "next/server";

import {
  KRISHNA_CHAT_CONTEXT_WINDOW,
  KRISHNA_PERSONA_SYSTEM_PROMPT
} from "@/lib/krishna-persona";
import { checkRateLimit, clientIpFromRequest } from "@/lib/rate-limit";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type Body = {
  messages?: ChatMessage[];
};

function sanitize(text: string): string {
  return text.replace(/[\u0000-\u001F\u007F<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 800);
}

function craftLocalReply(lastUserMessage: string): string {
  const cleaned = sanitize(lastUserMessage);

  return [
    "You are facing a meaningful test, and your clarity matters more than urgency.",
    `Your present dilemma: "${cleaned.slice(0, 220)}${cleaned.length > 220 ? "..." : ""}"`,
    "Reflect in this order: duty, motive, and consequence.",
    "1) Identify one action aligned with responsibility, not fear.",
    "2) Execute that action today with steadiness.",
    "3) Release obsession with immediate outcome and review calmly tonight."
  ].join(" ");
}

export async function POST(request: Request) {
  const ip = clientIpFromRequest(request);
  const rate = checkRateLimit(`chat:${ip}`, 20, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many chat requests. Please retry in a minute." },
      { status: 429 }
    );
  }

  const body = (await request.json().catch(() => null)) as Body | null;
  if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
    return NextResponse.json({ error: "Messages are required." }, { status: 400 });
  }

  const recent = body.messages.slice(-KRISHNA_CHAT_CONTEXT_WINDOW.maxRecentMessages);
  const lastUser = [...recent].reverse().find((message) => message.role === "user");

  if (!lastUser || typeof lastUser.content !== "string") {
    return NextResponse.json({ error: "Please send a valid user message." }, { status: 400 });
  }

  const trimmed = sanitize(lastUser.content);
  if (trimmed.length < 4) {
    return NextResponse.json({ error: "Please ask a clearer question." }, { status: 400 });
  }

  const reply = craftLocalReply(trimmed);

  return NextResponse.json(
    {
      reply,
      model: "local-guidance-engine",
      persona: KRISHNA_PERSONA_SYSTEM_PROMPT
    },
    { status: 200 }
  );
}
