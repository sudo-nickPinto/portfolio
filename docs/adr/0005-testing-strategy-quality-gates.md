---
title: "ADR-0005: Testing Strategy and Quality Gates"
status: Accepted
date: 2026-08-05
last-reviewed: 2026-08-05
---

# ADR-0005: Testing Strategy and Quality Gates

## Context

This decision defines what CI enforces from the first commit of Phase 2, and every later
phase's exit criteria depend on those gates already existing — which is what makes the
test *shape*, not just its presence, a Phase 1 decision. Getting the shape wrong is costly
in a specific way: a suite built around unit-testing components accumulates tests that
have to be deleted, not merely extended, if the strategy later changes.

The standard testing pyramid assumes meaningful domain logic — business rules, state,
calculations. The v1 scope (Product Brief, F1–F8) has almost none of that; it is a content
site whose actual failure modes are broken routes, broken links, layout breakage, and
accessibility regressions. Unit-testing presentational components under those conditions
produces tests that verify the implementation against itself and break on every refactor
without catching a real regression.

## Decision

An inverted pyramid, weighted toward this project's actual failure modes rather than
toward domain logic it does not yet have:

| Layer | Coverage | Rationale |
|---|---|---|
| End-to-end | Every route loads, navigation works, no console errors | The failure modes a content site actually has |
| Accessibility | Every route, zero violations | Enforces ADR-0004; a binary gate, not a percentage |
| Unit | `lib/` only — content parsing, schema validation, utilities | Where real logic and stable interfaces actually live |
| Component | Only genuinely stateful components | Rare in v1; reserved for real interaction logic |

All layers run in CI and block merge to `main` on failure — none are advisory. Specific
tools and command wiring are recorded in the Phase 2 CI configuration, not here.

**Explicit non-goal: a code-coverage percentage target.** A coverage number incentivizes
tests that satisfy the number rather than tests that catch regressions — the opposite of
what this strategy is choosing gates to do.

## Out of Scope

This ADR sets the shape of the test suite and the CI gating policy. It does not specify
tool selection, exact command sequencing, or CI provider configuration — those are
implementation details recorded in the Phase 2 pipeline, not architectural commitments.

## Alternatives Considered

### Standard pyramid — heavy component-level unit testing

Rejected for the reason in Context: this project's logic surface is thin today, and
testing presentational components under those conditions is negative value, not neutral.

### Manual QA before each launch only

Rejected. It doesn't scale to "every merge," which is where the Definition of Done places
the quality bar, and it would let a regression — including an accessibility regression —
sit in production until the next manual pass caught it.

### A coverage-percentage target

Rejected — see the Decision section's explicit non-goal.

## Consequences

CI fails on the failure modes this project can actually have, without the maintenance drag
of a large, brittle unit-test suite asserting implementation detail.

If the project's logic surface grows later — Phase 7's data layer, Phase 8's
confidence-threshold and citation logic — this strategy is expected to expand accordingly;
it describes the system as scoped through Phase 5, not a permanent ceiling.

## Review Conditions

Revisit at the start of Phase 7 and Phase 8: each introduces a real logic surface that this
strategy does not yet cover, and each should explicitly decide what dedicated test coverage
that logic needs rather than inheriting v1's shape by default.
