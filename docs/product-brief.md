---
title: Product Brief
status: Approved
phase: Phase 0 — Product Definition & Scope Freeze (closed)
last-reviewed: 2026-08-05
---

# Product Brief

This document defines **who this site is for, what v1 contains, and what success looks
like**. It exists so that scope disputes during the build are resolved by reference rather
than by argument.

Once the owner approves the scope freeze, the v1 feature list below becomes **closed**. New
ideas go to the post-launch backlog, not into v1. This is the mechanism that protects the
launch date.

---

## 1. Audience

The founding brief named five primary audiences. Five priorities is zero priorities, and
these five have partly opposed needs — a recruiter wants to leave quickly with a clear
impression, while a senior engineer wants to stay and dig. Designing for both at once
produces a page that serves neither.

The audiences collapse cleanly into two personas, distinguished by the single variable that actually
changes the design: **how much time they will spend.**

### Persona A — The Scanner

Recruiters and hiring managers. **The primary persona.** Roughly 60 seconds, frequently on a
phone, often with a dozen other tabs open.

They need to answer four questions without scrolling far or thinking hard:

1. Who is this person, and what kind of engineer are they?
2. What have they actually built?
3. Are they plausibly a fit for the role I'm hiring?
4. How do I contact them, and where's the resume?

**Design implications.** The home page must answer all four above the fold or immediately
below it. Fast on mobile over a bad connection. No interaction required to get the core
message — no carousel to advance, no animation to wait through, no scroll-jacking. The
resume is one click from anywhere. Nothing clever is allowed to stand between this person
and those four answers.

**The failure mode to avoid:** a beautiful site that requires exploration to understand.
The Scanner will not explore.

### Persona B — The Digger

Technical interviewers and senior engineers, usually arriving *after* the Scanner has passed
the résumé along, often the day before an interview. Ten minutes or more, on a laptop,
reading closely and skeptically.

They want:

1. How does this actually work?
2. Did this person make real decisions, or follow a tutorial?
3. Can they explain a tradeoff?
4. Is the code and writing any good?

**Design implications.** Project pages need genuine technical depth — the decision, the
alternatives, the thing that went wrong. The repository is part of the product and will be
read. ADRs, CI configuration, and test suites are all surfaces this person judges.

**The relationship between the two personas is the core design principle of this site:**
depth is **discoverable, not load-bearing**. The site must fully succeed for a Scanner who
never notices the depth exists. The Digger is rewarded for looking, never required to.

---

## 2. Success Criteria

Success is defined in two tiers, because the outcome that matters most is the one this site
has the least direct control over.

### Launch criteria (binary, verifiable on Aug 21)

- [ ] Live on a real domain over HTTPS
- [ ] Every v1 feature below is shipped and reachable
- [ ] Lighthouse Performance ≥ 95 and Accessibility = 100 on every route
- [ ] Zero automated accessibility violations; manual keyboard + screen-reader pass complete
- [ ] Fully usable on a 320px viewport
- [ ] Zero placeholder text anywhere on the site
- [ ] Usable on mobile readers as well
- [ ] `README.md` explains what this is, why it exists, and how it works

### Outcome criteria (assessed in December 2026)

Confirmed by owner, 2026-08-05.

| Type | Indicator | Why this one |
|---|---|---|
| **Leading** | The site is sent unprompted in ≥ 80% of applications | If it isn't being used, nothing else matters |
| **Leading** | ≥ 1 interviewer references a project page unprompted | Direct evidence the Digger surface works |
| **Qualitative** | Feedback from ≥ 3 engineers asked to review it critically | The only reliable early signal |

**Deliberate non-metrics:** page views, time on site, GitHub stars. This site has an audience
measured in dozens of the *right* people. Optimizing for traffic would actively corrupt the
design.

**Interview conversion rate was considered and rejected.** It is confounded by resume
quality, referrals, timing, and market conditions to the point where the site's contribution
cannot be isolated. A metric you cannot attribute is a metric that will be used to justify
whatever you already believe.

---

## 3. v1 Scope (Frozen on owner approval)

Every feature carries a justification: **which persona it serves, what they learn from it,
and what it costs to maintain annually.** No paragraph, no feature — this rule is the main
defense against the scope creep that the "personal operating system" framing invites.

### F1 — Home page
**Scanner (primary).** Answers all four Scanner questions in one screen: name, what kind of
engineer, three project cards with one-line outcomes, and a visible path to resume and
contact. This is the single most important page on the site; roughly half the visitors will
see nothing else. *Maintenance: ~1 hr/yr, positioning copy as focus shifts.*

### F2 — Projects index
**Both.** A scannable list of all projects with enough signal — problem, stack, outcome — to
choose one. Serves the Scanner comparing breadth and the Digger choosing where to dig. Each
entry links out to a pre-recorded demo video and the project's GitHub repository — the demo
gives the Scanner a 30-second alternative to reading, and the repo link gives the Digger the
one thing they'll look for first. These are static, pre-recorded assets and links, not a
live integration — no relation to the performance-budget question raised for F4's media.
*Maintenance: grows with the project count, ~1 hr/yr.*

### F3 — Project detail pages (3 at launch)
**Digger (primary).** The depth layer, and the highest-value content on the site. Each page
follows a fixed structure: problem, approach, **one key technical decision with its
alternatives**, outcome, and what you'd do differently. That third element is what
distinguishes this from every tutorial-follower's portfolio, and it is the part interviewers
actually respond to. *Maintenance: ~2 hrs/yr; write-ups age slowly.*

**The three, in page order:**

| # | Project | Why it's here |
|---|---|---|
| 1 | **DOBLE** — iOS EMS centralization app for Darien EMS Post 53 | **The anchor.** In production with real EMS members using it. A named client, real users, and a domain where reliability is not an abstraction. This is the strongest fact on the entire site and everything else is arranged around it. |
| 2 | **YouTube recommendation algorithm — large-scale network analysis** | Distinctive and hard to fake. Large-scale data collection, graph analysis, algorithmic auditing. The one project that also serves an academic audience if that reactivates. |
| 3 | **This site** — engineering deep dive | Placed last, deliberately. Written about decisions rather than outcomes: the ADR corpus, the enforced accessibility and performance gates, the content-source boundary. Links directly into `docs/adr/` and the CI configuration. |

Three ordering rules, each load-bearing:

- **DOBLE is first on the index and featured on the home page.** Production software with real
  users beats everything else available, and a Scanner who reads one card must read that one.
- **This site is last.** A self-referential project leading the list reads as thin. Arriving
  at it after two substantive projects, the Digger has already decided the work is real, and
  the page becomes the payoff for looking rather than a claim asking to be believed.
- **No fourth page in v1.** Three strong pages beat four uneven ones. A visibly thin entry
  costs more credibility than the extra row gains.

### F4 — About
**Both.** Background, current focus, what you're looking for, current location/time zone,
photos, and a GitHub activity graph. The Scanner reads the first paragraph; the Digger reads
all of it. *Maintenance: ~1.5 hr/yr — photos and the "currently" line are the parts most
prone to going quietly stale.*

Two implementation decisions, resolved to protect the site's other commitments:

- **GitHub activity is a static embeddable stats image** (e.g. a contribution-graph image
  service), not a live API call. It updates itself with no code on this site's side, and
  introduces no runtime dependency or rate limit — consistent with keeping v1 backend-free.
- **Photos ship in v1; video does not.** A photo is cheap against the performance budget; a
  video is not — self-hosting one is easily 10–100x the entire per-route JS budget, and this
  is exactly the kind of thing that gets shipped un-optimized under deadline pressure and
  quietly blows the locked LCP target in Phase 5. Video is deferred to the post-launch
  backlog, to be added later as a lazy-loaded YouTube/Vimeo embed once there's no deadline
  forcing a shortcut.

### F5 — Resume
**Scanner (primary).** A downloadable PDF plus an HTML version. Both, deliberately:
recruiters need the PDF for their ATS, and the HTML version is linkable, accessible, and
indexable. *Maintenance: ~2 hrs/yr; must never be out of date, since a stale resume is worse
than no resume.*

### F6 — Contact
**Scanner (primary).** Email, GitHub, LinkedIn. **A static mailto and links, not a form** —
a form requires a backend, spam handling, and deliverability monitoring, all to replicate
what an email client already does. *Maintenance: ~0.*

### F7 — "Other work" strip
**Both.** A compact row at the bottom of the projects index: name, one line, screenshot,
link. Holds the designed client websites and the in-progress gym/social app. Present as
evidence of range and activity without letting either compete visually with the three
project pages. The gym app is labeled as in progress — in-flight work is a legitimate and
often *better* interview topic than finished work, provided it is not dressed up as
complete. *Maintenance: ~0.5 hr/yr.*

### F8 — Global surfaces
**Both.** Navigation, footer, 404 page, per-page metadata, Open Graph cards. The OG cards
matter more than they appear to: this link will be pasted into Slack, LinkedIn messages, and
email, and an unstyled preview is the first impression in each case. *Maintenance: ~0.*

---

## 4. Anti-Goals (Explicitly out of scope for v1)

Naming these is as important as naming the features. Each is a real temptation with a real
cost, and the reason for exclusion is recorded so it doesn't get re-argued in week two.

| Excluded | Why |
|---|---|
| **Blog** | Requires ongoing writing to avoid looking abandoned. An empty or stale blog is a negative signal. Add only with a genuine commitment to publish. |
| **CMS / admin UI** | Content-as-code is version-controlled, reviewable, and has no runtime dependency. A CMS solves a multi-author problem that does not exist. |
| **Database / backend** | Zero v1 benefit, adds a runtime failure mode during recruiting season. Deferred to Phase 7 as a deliberate learning exercise on a *live, stable* product. |
| **AI features** | Highest risk item in the project (an LLM can fabricate credentials about you to a hiring manager). Deferred to Phase 8, behind an eval suite. |
| **Authentication** | Nothing to protect. |
| **Search** | Useless below ~30 pages. |
| **Comments / newsletter** | Moderation and deliverability obligations, no audience benefit. |
| **Internationalization** | Audience is English-speaking. Retrofitting is real work but this cost is correctly deferred. |
| **Elaborate animation** | Motion built under deadline pressure is where accessibility regressions hide. v1 gets subtle transitions that fully disable under `prefers-reduced-motion`; nothing load-bearing. |
| **Dark mode toggle** | The site *will* respect `prefers-color-scheme` — that's nearly free. A manual toggle requires persistence, a hydration-safe implementation, and doubles visual QA surface. Not worth it in v1. |
| **Custom illustration / 3D / WebGL** | High cost, high performance risk, and reads as decoration rather than engineering. |
| **Design system as a phase** | The design system is *extracted* from real components after they exist and repeat, not authored in advance. |

---

## 5. Constraints

| Constraint | Value |
|---|---|
| Launch target | 2026-08-21 |
| Capacity to launch | ~100 hours |
| Domain | `nick-pinto.com`, registered by owner at Cloudflare, 2026-08-05 |
| Repository | Fully public — every document is a portfolio artifact |
| Accessibility | WCAG 2.2 AA, enforced in CI |
| Performance | LCP < 1.5s, CLS < 0.1, INP < 200ms, < 100KB JS/route |
| Support matrix | Evergreen browsers (last 2 versions), iOS Safari 16+, ≥ 320px viewport |
| Post-launch learning tracks | Sequential: frontend (v1) → backend/data (Phase 7) → AI (Phase 8) |

**The governing tiebreaker rule:** *Before launch, shipping wins. After launch, learning
wins.* Pre-launch, take the boring well-trodden option every time. Post-launch, with a live
product and no deadline, deliberately take the harder path — that is when learning is nearly
free, because nothing is at risk.

**Note on the domain:** `.com` does not carry `.dev`'s automatic HSTS-preload enforcement.
This is a one-time checkbox in Phase 2 (Vercel's "Always redirect HTTP to HTTPS" plus an
HSTS header), not an ongoing cost — but it must not be silently skipped, since the
accessibility/security posture assumes HTTPS is non-optional.

---

## 6. Open Items Blocking Scope Freeze

1. ~~Domain~~ — **resolved 2026-08-05.** `nick-pinto.com`, registered directly by the owner
   at Cloudflare. See §5 for the HSTS follow-up this choice implies for Phase 2.

2. ~~Which projects ship~~ — **resolved 2026-08-05.** See F3 and F7. DOBLE, the YouTube
   network analysis, and this portfolio.

3. ~~December success criteria~~ — **resolved 2026-08-05.** See §2.
4. ~~Astro vs. Next.js~~ — **resolved 2026-08-05.** Next.js, on the strength of the owner's
   confirmed-firm commitment to Phase 7 (backend/data) and Phase 8 (AI). See
   `docs/adr/0001-framework-language-styling-hosting.md`.
5. *(Post-launch)* Is the Academic a real audience, or permanently deferred? The YouTube
   network analysis is the asset that would carry this if it reactivates.
   - not really - looking for full time job over grad school

---

## 7. Approval

Phase 0 exits when the owner approves this document. On approval the v1 feature list is
**frozen**: new ideas go to the post-launch backlog until launch, without exception.

- [x] Owner approves audience definition (§1)
- [x] Owner approves v1 scope F1–F8 and the anti-goals (§3, §4)
- [x] Owner confirms success criteria — 2026-08-05
- [x] Project selection resolved — 2026-08-05
- [x] Domain registered — `nick-pinto.com`, 2026-08-05

**Approved by:** Nicholas Pinto
**Date:** 2026-08-05

**Phase 0 is closed.** Per the Engineering Foundation Plan, work proceeds to **Phase 1 —
Engineering Foundation**: five ADRs (framework/hosting, content schema boundary, URL
structure, accessibility conformance, testing strategy), batched for a single ChatGPT review
pass before acceptance. ADR-0001 opens with the Astro-vs-Next.js question left open in
Open Item 4 above.

---

## 8. Post-Launch Backlog

Opened at scope freeze. Everything deferred lands here rather than in v1. Nothing in this
list may be pulled forward before launch without the owner explicitly waiving the freeze.

- Gym/social app project page — promote from the "Other work" strip once there is a specific
  technical problem worth writing about
- About-page video — lazy-loaded YouTube/Vimeo embed, once there's no deadline pressure
  forcing an unoptimized shortcut against the LCP budget
- Manual dark-mode toggle
- Blog — only alongside a real commitment to publish
- Academic-audience surface (see Open Question 5)
- Backend and data layer (Phase 7)
- AI resume Q&A (Phase 8, gated on evals)
