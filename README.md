# Shrimad Web App

Cross-device scripture platform built from the existing Android dataset and audio assets.

## Included in this version

- Bhagavad Gita + Hanuman Chalisa library.
- Chapter and verse navigation.
- Verse detail with:
  - Sanskrit
  - Transliteration
  - English and Hindi meaning
  - Real-life practical insight
- Verse-specific FAQ.
- Scenario guidance form:
  - choose life field
  - describe current problem
  - receive practical action plan
- Shlok audio player:
  - recitation (Hindi)
  - meaning audio (Hindi)
  - auto-detects missing audio.
- Krishna Chat beta module with secure persona scaffolding.

## Tech

- Next.js (App Router)
- TypeScript (strict)
- API routes for scenario/chat
- Security headers + CSP

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Content source

Data and audio are served from:

- `public/data/`
- `public/audio/`

## Startup architecture

See [`docs/STARTUP_ARCHITECTURE.md`](./docs/STARTUP_ARCHITECTURE.md).
