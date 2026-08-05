---
title: Architecture Overview
status: Current as of Phase 1 — all five ADRs accepted, pre-implementation
last-reviewed: 2026-08-05
---

# Architecture Overview

One page, current state. This document describes *what exists and why*, at the level of
"why" that changes rarely — implementation detail belongs in code, not here. Every claim
below traces to a decision recorded in `docs/adr/`.

## System Shape

A single Next.js application, statically-leaning where possible, deployed as one
deployable to Vercel. No database, no auth, no backend service in v1 — those are deliberate
absences (see `docs/product-brief.md` §4 Anti-Goals), not oversights, and are scheduled to
arrive in Phase 7 (data) and Phase 8 (AI) as separate, later decisions.

```
                        ┌─────────────────────────────┐
                        │      nick-pinto.com          │
                        │   (Cloudflare DNS → Vercel)   │
                        └───────────────┬───────────────┘
                                        │
                        ┌───────────────▼───────────────┐
                        │        Vercel (hosting)        │
                        │  Next.js App Router (TS, strict)│
                        │  Tailwind CSS · Framer Motion   │
                        └───────────────┬───────────────┘
                                        │  reads via lib/content/ ONLY
                        ┌───────────────▼───────────────┐
                        │         lib/content/            │
                        │   (the one boundary — ADR-0002) │
                        └───────────────┬───────────────┘
                                        │
                        ┌───────────────▼───────────────┐
                        │  content/ (MDX + typed modules) │
                        │  validated by lib/schema/ (Zod) │
                        └─────────────────────────────────┘

        Phase 7 (later): Supabase slots in behind lib/content/,
        replacing or supplementing content/ — pages above do not change.
        Phase 8 (later): an AI Q&A surface, gated on an eval suite,
        added as its own bounded feature — not shown, not yet designed.
```

## Decisions in force

| Area | Decision | Record |
|---|---|---|
| Framework / language / styling / hosting | Next.js App Router, TypeScript strict, Tailwind, Vercel | ADR-0001 |
| Content boundary | `content/` accessed only through `lib/content/`, enforced by ESLint | ADR-0002 |
| URLs | Flat, permanent slugs (`/projects/<slug>`); redirect on any change | ADR-0003 |
| Accessibility | WCAG 2.2 AA, automated (axe/CI) + manual pass per launch | ADR-0004 |
| Testing | Inverted pyramid — E2E/a11y first, unit tests confined to `lib/` | ADR-0005 |

## What is explicitly not architected yet

- **Component structure below the top level** — folder conventions inside `components/`
  are a Type 2 (cheap-to-reverse) decision per the governance model and are decided in code
  during Phase 4, not here.
- **The design system** — extracted from real, repeated components in Phase 6, not
  authored in advance (Engineering Foundation Plan §4).
- **Phase 7's data model and Phase 8's AI architecture** — genuinely undesigned. They will
  each get their own ADR(s) when those phases begin, informed by how `lib/content/` and the
  rest of v1 actually turned out in practice, not guessed at now.

## Keeping this current

This file should be updated whenever a structural decision changes — a new top-level
directory, a new external dependency at the level of ADR-0001–0005, a new ADR. It is
explicitly *not* meant to track routine feature work; that would make it rot the fastest
document in the repo, which is the opposite of its purpose.
