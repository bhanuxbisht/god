import type { Metadata } from "next";

import { TopNav } from "@/components/top-nav";

import "./globals.css";

export const metadata: Metadata = {
  title: "Shrimad Seva",
  description:
    "A calm, practical web platform for Bhagavad Gita and other Hindu scriptures with meaning, audio, and life application."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="ambient-layers" aria-hidden>
          <div className="aurora" />
          <div className="chariot" />
        </div>
        <main className="page-shell">
          <TopNav />
          {children}
        </main>
      </body>
    </html>
  );
}
