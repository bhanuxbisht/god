"use client";

import { FormEvent, useState } from "react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export function KrishnaChatClient() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "I can guide you with a Krishna-inspired perspective. Share your current dilemma and I will respond with calm, practical steps."
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = input.trim();
    if (trimmed.length < 4 || loading) {
      return;
    }

    setLoading(true);
    setError(null);
    const nextMessages = [...messages, { role: "user" as const, content: trimmed }];
    setMessages(nextMessages);
    setInput("");

    try {
      const response = await fetch("/api/krishna-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages })
      });

      const body = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !body.reply) {
        throw new Error(body.error ?? "Krishna chat is not available right now.");
      }

      setMessages((current) => [...current, { role: "assistant", content: body.reply! }]);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Request failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="card spacing-md">
      <div className="chat-window">
        {messages.map((message, index) => (
          <article
            key={`${message.role}-${index}`}
            className={message.role === "assistant" ? "chat-bubble assistant" : "chat-bubble user"}
          >
            <p>{message.content}</p>
          </article>
        ))}
      </div>

      <form className="chat-form" onSubmit={onSubmit}>
        <label htmlFor="message">Your question</label>
        <textarea
          id="message"
          name="message"
          value={input}
          maxLength={600}
          minLength={4}
          required
          onChange={(event) => setInput(event.target.value)}
          placeholder="How do I stay calm while taking a tough life decision?"
        />
        <button className="button" type="submit" disabled={loading || input.trim().length < 4}>
          {loading ? "Thinking..." : "Ask Krishna Guide"}
        </button>
      </form>
      {error ? <p className="error">{error}</p> : null}
    </section>
  );
}
