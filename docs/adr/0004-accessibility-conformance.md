---
title: "ADR-0004: Accessibility Conformance Target and Enforcement"
status: Accepted
date: 2026-08-05
last-reviewed: 2026-08-05
---

# ADR-0004: Accessibility Conformance Target and Enforcement

## Context

"Accessibility is mandatory" (the founding brief, `docs/vision.md`) has no conformance
target or enforcement mechanism, which makes it unfalsifiable. Retrofitting accessibility
onto a site not built with it is categorically more expensive than building with it from
the first component, since semantic structure and focus management are embedded
architectural properties, not a final pass — which is what makes the target itself, and
not just individual components' behavior, a Phase 1 decision.

The owner's commitment to animation and richer client-side design (ADR-0001) is in
tension with this: motion is one of the more common sources of accessibility regressions
when added under deadline pressure. This ADR resolves that tension with one binding rule
rather than leaving it to individual judgment calls later.

## Decision

**Target: WCAG 2.2 Level AA.** Enforced through both an automated check integrated into
CI, gating every route on every merge, and a manual pass — keyboard-only navigation and a
screen-reader pass representative of the support matrix in the Product Brief — required
before each launch. The automated check alone is not sufficient enforcement.

**All animation must degrade correctly under a user's reduced-motion preference** — fully
disabled or reduced to a non-motion transition — verified as part of the manual pass. This
is the mechanism that resolves the animation/accessibility tension: the commitment to
richer client-side design does not conflict with this target as long as this rule holds
without exception.

## Out of Scope

This ADR sets the conformance target and its enforcement mechanism. It does not specify
component-level implementation patterns, nor does it cover accessibility considerations
specific to a future AI interface (Phase 8) — that gets its own review when designed.

## Alternatives Considered

### WCAG 2.1 AA

Rejected. 2.2 is a strict superset of 2.1; targeting 2.1 achieves a weaker outcome for the
same effort.

### WCAG AAA

Rejected as disproportionate to this project's actual risk profile and timeline — AAA
includes criteria (e.g. sign-language interpretation for all video) not proportionate here.
AA is the level referenced by most accessibility legislation as the practical standard.

### Automated testing only

Rejected. Automated tooling reliably catches a minority of real conformance issues — it
verifies structural properties like missing alt text, not whether a screen-reader user can
actually complete a task. Treating it as sufficient would make the "mandatory" claim as
unfalsifiable as the original, unenforced version.

### No formal target — "accessible where practical"

Rejected as the original problem restated: not falsifiable, and not something a reader of
the CI configuration could verify for themselves.

## Consequences

A testable, publicly verifiable claim rather than a claim in prose. In exchange, every
interactive and animated component must be built accessible from the start, including
anything using the animation library chosen in ADR-0001.

## Review Conditions

Revisit if WCAG's next revision changes what AA requires materially, or if the support
matrix in the Product Brief changes in a way that affects which assistive technology the
manual pass should represent.
