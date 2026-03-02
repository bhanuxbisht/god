# Startup Architecture (100K+ Users)

## 1) Product Surface

- Public reading app: scripture browsing, shlok detail, audio, FAQ, life-scenario guidance.
- Authenticated layer (next phase): profile, bookmarks, streaks, personalized paths.
- AI layer (next phase): Krishna Chat with managed memory and safety guardrails.

## 2) Technical Topology

- Frontend: Next.js on edge-friendly hosting.
- Static content (JSON + MP3): CDN cache with immutable file versioning.
- API routes: serverless handlers with strict input validation and rate limiting.
- Data platform (phase 2): Postgres + Redis for user state, subscriptions, chat memory.
- Background jobs: queue workers for notifications, content indexing, and analytics pipelines.

## 3) Scaling Plan

- 0-20K MAU:
  - Static rendering for scripture pages.
  - CDN for all MP3 and JSON.
  - Lightweight API with per-IP throttling.
- 20K-100K MAU:
  - Add Redis caching for expensive endpoints.
  - Add search index (Postgres FTS / Meilisearch).
  - Add observability (OpenTelemetry + error monitoring).
- 100K+ MAU:
  - Regional edge deployment.
  - Queue-backed async personalization.
  - Read replica strategy for analytics and heavy reads.

## 4) Security Baseline

- Strict CSP and hardened security headers.
- Input length limits + sanitization on user-provided text.
- No secret leakage to client; environment variables server-side only.
- Dependency scanning and SAST in CI.
- Rate limit + abuse detection for chat and form endpoints.

## 5) Revenue Design

- Free tier:
  - Core scripture reading
  - Limited scenario guidance
- Paid tier:
  - Advanced Krishna Chat sessions
  - Personalized daily sadhana plans
  - Premium audio packs and commentary tracks
  - Family/mentor sharing dashboards
- Institutional tier:
  - Temple/community dashboards and content curation tools

## 6) Krishna Chat Readiness

- Persona system prompt separated in code.
- Context window and memory policy isolated for future LLM integration.
- API contract already prepared for plugging in external AI provider.
