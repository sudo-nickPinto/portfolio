# nick-pinto.com

Nicholas Pinto's personal engineering platform — a portfolio, resume companion, and
software project in its own right. The full reasoning behind every non-trivial decision
here is recorded in `docs/`, not in this file.

## What this is

A recruiter-facing portfolio site that rewards a closer look: project write-ups that
include the decision and the alternatives considered, not just the outcome, and a
repository built with the same engineering discipline (ADRs, CI gates, accessibility
enforcement) that the write-ups describe.

## Why it exists

Two audiences, one site. A recruiter should get name, role, three projects, and a resume
in under a minute. An engineer who stays longer should find the actual technical depth —
architecture decisions, CI configuration, the content pipeline itself. See
`docs/product-brief.md` §1 for the full audience/design reasoning.

## How it works

- **Framework:** Next.js (App Router), TypeScript strict mode, Tailwind CSS, deployed on
  Vercel — `docs/adr/0001-framework-language-styling-hosting.md`.
- **Content:** MDX + typed modules in `content/`, validated by Zod schemas in
  `lib/schema/`, read only through `lib/content/` — the one access module, enforced by an
  ESLint rule. `docs/adr/0002-content-architecture-boundary.md`.
- **URLs:** flat, permanent slugs; a retired slug always redirects rather than 404ing.
  `docs/adr/0003-url-information-architecture.md`.
- **Accessibility:** WCAG 2.2 AA, enforced by an automated `axe` pass in CI on every route
  plus a manual pass before each launch. `docs/adr/0004-accessibility-conformance.md`.
- **Testing:** an inverted pyramid — E2E and accessibility tests cover every route; unit
  tests are confined to `lib/`. `docs/adr/0005-testing-strategy-quality-gates.md`.

`docs/architecture.md` is the current-state summary; `docs/adr/` has the reasoning behind
each entry in it.

## Working in this repository

See `.claude/CLAUDE.md` for commands, non-negotiable rules (content boundary, route
checklist, test shape), and how content and routes get added.

```
npm install
npm run dev
```

## License

See `LICENSE`.
