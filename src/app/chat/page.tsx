import { KrishnaChatClient } from "@/components/krishna-chat-client";

export default function ChatPage() {
  return (
    <div className="content-grid">
      <section className="card spacing-md">
        <p className="kicker">Future Premium Feature</p>
        <h1>Krishna Chat</h1>
        <p>
          A guided chat assistant inspired by Gita teachings, with context memory and startup-grade guardrails.
          This beta includes secure scaffolding and a controllable persona layer.
        </p>
      </section>
      <KrishnaChatClient />
    </div>
  );
}
