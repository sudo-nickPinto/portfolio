---
title: "ADR-0001: Framework, Language, Styling, and Hosting"
status: Accepted
date: 2026-08-05
last-reviewed: 2026-08-05
---

# ADR-0001: Framework, Language, Styling, and Hosting

## Context

This choice touches every file in the project and is expensive to reverse, so it is
decided once, deliberately, rather than emerging by accident from the first line of code.

Two facts bound the decision:

1. The Product Brief (`docs/product-brief.md`, §5) fixes v1's performance and
   accessibility budgets and a launch date. Those numbers govern; this ADR does not
   restate them.
2. The owner has confirmed a firm commitment to two post-launch tracks — Phase 7
   (backend/data modeling) and Phase 8 (AI-driven resume Q&A) — and to using third-party
   animation/design packages (e.g. Framer Motion) in v1.

v1 itself is a content site, which a JS-minimal framework serves best. Phase 7 and 8 need
server-side data access and API routes, which such a framework does not provide natively.
The decision below resolves that in favor of the framework that serves the full,
committed roadmap rather than only v1.

## Decision

**Next.js (App Router), TypeScript in strict mode, Tailwind CSS, deployed on Vercel.
Framer Motion for client-side animation, scoped to the components that use it.**

## Out of Scope

This ADR governs the framework, language, styling approach, and hosting platform only. It
does not decide: component or folder structure below the top level, the design system
(extracted later, see Engineering Foundation Plan §4), state management, or the specific
architecture of Phase 7 or Phase 8 — each gets its own ADR when that phase begins.

## Alternatives Considered

### Astro

The stronger choice for v1 in isolation — its islands architecture ships minimal JS by
default, making the Product Brief's performance budget easy to hit rather than something
to actively defend.

Rejected because it does not carry the site through Phase 7 and Phase 8 without either a
framework migration or a second, bolted-on API service. Given the owner's commitment to
those phases is firm, the realistic comparison is not "Astro vs. Next.js for v1" but
"pay a modest, budgeted performance cost now vs. an unplanned migration later." The latter
is the more expensive path, and it also threatens the ADR-0002 content boundary that
exists specifically to keep that kind of change contained.

### Remix / SvelteKit / plain Vite + React

Comparable server/API capability to Next.js, but weaker integration with the chosen host:
Vercel's Next.js support (preview deploys, image optimization, function routing) is more
mature than its support for these alternatives. Plain Vite + React was rejected outright —
it would mean hand-building routing and SSR that Next.js already provides.

### Hosting: Vercel vs. Netlify vs. self-managed

Netlify is a reasonable peer for a static site but has weaker Next.js-specific tooling.
Self-managed hosting was rejected against the project's continuity principle (Engineering
Foundation Plan §1.9): a single-maintainer project should minimize standing operational
obligations, and self-managed infrastructure is one with no corresponding benefit here.

### Styling: Tailwind vs. CSS Modules / CSS-in-JS

Runtime CSS-in-JS (styled-components and similar) adds client JS weight that works against
the performance budget. CSS Modules is a comparable alternative on performance grounds;
Tailwind is preferred because utility classes make repeated patterns visible as they
accumulate, which is what the Phase 6 design-system extraction depends on.

## Consequences

v1 ships more client JS than an Astro-based equivalent would — an accepted, budgeted cost,
verified against the Product Brief's budget in CI rather than assumed safe. Framer Motion
and any future client-heavy package must be scoped to the components that need them, not
loaded globally, or the budget is violated by default rather than by deliberate choice.

In exchange, no framework migration is needed to reach Phase 7 or Phase 8, and production
deployment is available from the first commit of Phase 2.

## Review Conditions

Revisit this ADR if the Phase 7 or Phase 8 commitment is dropped or indefinitely
deferred — the case for Next.js over Astro weakens substantially once the server/API need
disappears. Also revisit if Vercel's Next.js integration or pricing changes materially
enough to threaten the continuity principle this decision leans on.
