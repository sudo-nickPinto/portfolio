# CLAUDE.md

Operational instructions for AI collaborators working in this repository. This file
describes *how to work here*; it does not restate decisions already recorded elsewhere.
The original planning-phase brief that shaped this project is archived at
`docs/vision.md` — read it for history, not for current instructions.

## Read this first

| Question | Where the answer lives |
|---|---|
| What are we building, for whom, by when? | `docs/product-brief.md` |
| What's the current architecture and why? | `docs/architecture.md` |
| Why was a specific decision made? | `docs/adr/000X-*.md` |
| What's the historical context / original brief? | `docs/vision.md` (archived, do not treat as current) |

If an instruction here conflicts with an accepted ADR, the ADR wins — open a new ADR to
change course rather than drifting from it silently.

## Current state

Phase 0 (Product Definition) and Phase 1 (Engineering Foundation — five ADRs) are closed.
Phase 2 (Repository & Pipeline) is in progress: Next.js app scaffolded, content boundary
(`lib/content/`) enforced by ESLint, testing wired per ADR-0005, CI wired per
`.github/workflows/ci.yml`. Production deploy and DNS cutover to `nick-pinto.com` are the
remaining Phase 2 items — see the repository's open issues/PRs for status, not this file;
this file is not updated per-task.

## Non-negotiable rules

- **Content boundary (ADR-0002).** Never import from `content/` directly, and never import
  a file inside `lib/content/` other than the barrel (`@/lib/content`). The ESLint rule in
  `eslint.config.mjs` enforces this — if it fires, fix the import, don't suppress the rule.
- **URLs are permanent (ADR-0003).** Never rename or remove a live route without adding a
  redirect in the same change.
- **Accessibility target is WCAG 2.2 AA (ADR-0004).** Every new route needs a passing entry
  in `e2e/a11y.spec.ts` (add its path to `e2e/routes.ts`). Any animation must degrade fully
  under `prefers-reduced-motion`.
- **Test shape follows the inverted pyramid (ADR-0005).** E2E and accessibility tests cover
  routes; unit tests are for `lib/` only (content parsing, schema validation, utilities); do
  not add component-level unit tests for presentational components. No coverage-percentage
  target — write tests that catch real regressions, not tests that satisfy a number.
- **v1 scope is frozen** (`docs/product-brief.md` §3–4). New feature ideas go to the
  post-launch backlog (§8), not into the current branch, without the owner explicitly
  waiving the freeze.

## Commands

```
npm run dev         # local dev server
npm run build        # production build
npm run lint          # ESLint, includes the content-boundary rule
npm run typecheck   # tsc --noEmit
npm run test:unit    # vitest, lib/ only
npm run test:e2e     # Playwright — routes + accessibility
npm run test:a11y    # Playwright — accessibility only
```

CI (`.github/workflows/ci.yml`) runs all of the above on every push/PR to `main` and blocks
merge on failure. Run them locally before pushing — a red CI run should be a surprise, not
a first draft.

## Adding a route

1. Add the page under `app/`.
2. Add its path to `e2e/routes.ts` — this is the single list both `e2e/routes.spec.ts` and
   `e2e/a11y.spec.ts` iterate, so one addition covers both.
3. If it reads repository content, go through `@/lib/content`; add a new module there (and
   a schema in `lib/schema/`) if the content type doesn't exist yet.

## Adding or changing content

Content lives in `content/` as MDX with front matter validated by a Zod schema in
`lib/schema/`. Add the `.mdx` file, then read it only through the corresponding function in
`lib/content/`. A schema-invalid front matter field fails the build, not silently renders.

## Known gap

Several accepted ADRs reference an "Engineering Foundation Plan" (decision-type framework,
continuity principle, design-system-extraction timing) by section number. That plan was
produced in conversation but was never committed to this repository as a file. Until it is
either recovered and committed or those references are inlined into the ADRs/architecture
doc that depend on them, treat citations to it as unverifiable and prefer the ADR's own
reasoning over the citation.
