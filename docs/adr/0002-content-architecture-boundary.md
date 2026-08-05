---
title: "ADR-0002: Content Architecture and Schema Boundary"
status: Accepted
date: 2026-08-05
last-reviewed: 2026-08-05
---

# ADR-0002: Content Architecture and Schema Boundary

## Context

The site is content-heavy, and Phase 7 commits to introducing a database (Supabase) for
some or all of that content. If application code reads content files directly wherever it
needs them, that migration becomes a rewrite of every page that ever imported content
rather than a contained change — an expensive-to-reverse coupling this ADR exists to
prevent.

## Decision

Content lives in the repository as MDX files and typed modules, validated against schemas,
and is read by application code through exactly one access module. No other code path may
read content directly — enforced by tooling in CI (Phase 2), not by convention.

## Out of Scope

This ADR decides the existence and location of the boundary, not the eventual database
technology, exact schema fields, or migration mechanics for Phase 7 — those are decided
when that phase begins, informed by how the boundary held up in practice.

## Alternatives Considered

### A database from day one

Rejected. It adds a runtime dependency — a service that can be unavailable — for no v1
benefit, working against both launch-risk and continuity concerns (Engineering Foundation
Plan §1.9). The point of Phase 7 is to add this deliberately, later, on an already-stable
product, not under a launch deadline.

### No boundary — components read content files directly

The path of least resistance, and rejected because it produces exactly the coupling this
ADR exists to avoid: migrating one project's data later would mean editing every file that
ever imported it, with no single point of change and no reliable way to verify
completeness.

### A generic, CMS-agnostic content abstraction

Considered and rejected as premature — designing an interface generic enough to support an
unknown future backend means guessing at that backend's shape today. The chosen boundary
makes a narrower, more honest promise: whatever the future backend turns out to be, the
change is contained to one module, without pre-committing to what that module's internals
must support.

## Consequences

The eventual migration becomes a rewrite of the access module's internals with stable
exported signatures — pages and components do not change. In exchange, v1 carries a small
amount of indirection for what is, today, a simple problem. That trade is appropriate
specifically because the future need is a stated commitment, not a hypothetical.

## Review Conditions

Revisit if a second consumer of this content ever appears (e.g. a CLI, an RSS feed) with
different shape requirements than the site itself — that may argue for restructuring the
boundary rather than only its internals. Also revisit at the start of Phase 7, when the
boundary's actual internals are redesigned around a real backend.
