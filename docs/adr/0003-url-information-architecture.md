---
title: "ADR-0003: URL and Information Architecture"
status: Accepted
date: 2026-08-05
last-reviewed: 2026-08-05
---

# ADR-0003: URL and Information Architecture

## Context

A URL becomes a public contract the moment it's live — bookmarked, emailed, indexed,
cited in interview notes. Changing one after it's been shared breaks every reference to
it silently. The damage from a bad choice here is external and cannot be patched
retroactively, which is what makes this decision architectural rather than incidental.

## Decision

Flat, human-readable, permanent slugs. No nested project categories. No date-based or
ID-based URLs.

```
/                         Home
/projects                 Projects index (includes the "other work" strip)
/projects/doble
/projects/youtube-recsys
/projects/this-site
/about
/resume
/contact                  or folded into the global footer — see Out of Scope
```

Slugs are permanent once published; the display title may change, the slug does not. If a
slug is retired, a redirect is added in the same change that removes it — a URL that was
ever live in production never resolves to a bare 404.

## Out of Scope

This ADR fixes the URL shape and the permanence rule. It does not decide whether `/contact`
is a standalone route or footer content — that is cheap to change later and is left to
whichever reads better once the home page and global footer are actually built.

## Alternatives Considered

### Nested/categorized URLs (e.g. `/projects/mobile/doble`)

Rejected. With three projects, a category taxonomy is structure built for a scale that
doesn't exist, and it nests a second hard-to-reverse decision (the taxonomy) inside this
one — a project that doesn't fit the existing categories forces every URL to be
reconsidered.

### Date-based or ID-based slugs

Rejected. A date prefix is ambiguous within a year (built in, or written about in?), and an
ID is meaningless to a person pasting a link into a message — a readable slug communicates
content before the page loads.

### Query-parameter or hash-based routing

Rejected. Neither indexes as a distinct page the way a path segment does, which works
against the SEO commitments in the Product Brief.

## Consequences

URLs are stable, guessable, and meaningful on sight. The permanence rule has no automatic
enforcement — it depends on the redirect being added in the same change that retires a
slug, not on a later cleanup pass.

## Review Conditions

Revisit the flat structure if the project count grows enough that a single index page
stops being scannable (the Product Brief already treats this as out of scope below ~30
items generally; for a projects list specifically, reconsider well before that). Consider
adding a CI check, once the sitemap exists, that fails if a previously-live slug
disappears without a corresponding redirect.
