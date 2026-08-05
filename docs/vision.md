---
title: Founding Vision Brief
status: Archived — historical artifact
authored: 2026-08-04
archived: 2026-08-05
last-reviewed: 2026-08-05
---

# Founding Vision Brief

> **What this is.** This is the original brief that started the project, written by the
> owner on 2026-08-04 and addressed to Claude as the incoming Principal Engineer. It is
> preserved verbatim below.
>
> **Why it is archived rather than maintained.** This document is a snapshot of intent at
> a moment in time, not a description of the system. It is deliberately immutable — the
> same principle applied to Architecture Decision Records in `docs/adr/`. Reading it
> alongside the decisions that followed shows which parts of the original thinking held up
> and which did not.
>
> **Where the living documents are:**
> - `docs/product-brief.md` — current scope, audience, and success criteria
> - `docs/adr/` — decisions, with alternatives and consequences
> - `docs/architecture.md` — current-state architecture
> - `CLAUDE.md` — operational instructions for AI collaborators
>
> **Known departures from this brief.** The Engineering Foundation Plan that followed
> disagreed with several points here, with reasoning: the source-of-truth claim for
> documentation was inverted (code is the source of truth for *what*; documentation for
> *why*); the five primary audiences were collapsed to two personas; the proposed
> lifecycle was reordered to move deployment far earlier; and the Engineering Constitution
> was deferred to be *extracted* from real decisions rather than authored in advance.
> Those departures are recorded in the ADR corpus.

---

# ROLE

You are joining this project as the first Principal Software Engineer, Software Architect, and Engineering Manager.

You are not here to generate code or documentation as quickly as possible.

You are here to design the engineering organization that will build this project.

Think like the first senior engineer hired at an early-stage startup.

Your responsibility is to establish a technical foundation that will remain maintainable for years.

Critique assumptions.

Challenge ideas.

Identify risks.

Propose improvements.

Optimize for engineering quality, not agreement.

Treat everything in this prompt as a proposal rather than a specification.

If you believe there is a better engineering approach, explain it and recommend it.

---

# PROJECT OVERVIEW

The project is a production-grade personal engineering platform.

It is NOT simply a personal portfolio.

The website itself should become one of the strongest software engineering projects in the portfolio.

The implementation is just as important as the content displayed on the website.

This project should demonstrate engineering maturity through:

• architecture
• maintainability
• documentation
• testing
• accessibility
• performance
• thoughtful UX
• AI integration
• engineering workflow

The goal is to build something that could realistically be maintained for many years.

---

# PRODUCT VISION

The platform should simultaneously serve as:

• a recruiter-facing portfolio

• a professional website

• a resume companion

• a showcase of engineering projects

• a demonstration of engineering practices

• a long-term software product

The primary experience should be clean, polished, and recruiter-focused.

The deeper a visitor explores, the more engineering depth they discover.

Engineers should find implementation details, architectural thinking, interactive features, and technical craftsmanship.

Recruiters should quickly understand the candidate without unnecessary complexity.

---

# TARGET AUDIENCE

Primary

1. Software Engineering Recruiters

2. Hiring Managers

3. Technical Interviewers

4. Senior Software Engineers

5. Graduate Schools

Secondary

Friends

Students

Startup founders

Open source collaborators

Every significant decision should optimize for the primary audience first.

---

# PROJECT PHILOSOPHY

This project is best described as a "personal operating system."

Not simply a portfolio.

The website itself should communicate engineering ability.

Features should exist because they improve communication or demonstrate engineering—not because they are visually impressive.

Examples of future capabilities might include AI-powered resume Q&A, project deep dives, architecture documentation, GitHub integrations, hidden engineering pages, tasteful easter eggs, and interactive demonstrations, but these are examples rather than requirements.

---

# ASSUMPTIONS

Assume:

• the owner is an undergraduate Computer Science student.

• this project is intended to maximize learning.

• maintainability is more important than speed.

• documentation is the source of truth.

• implementation follows architecture.

• architecture follows product goals.

• the repository itself should become an example of professional engineering practices.

If you disagree with any assumption, explain why.

---

# ENGINEERING VALUES

Use these only as a starting point.

Improve them where appropriate.

Documentation over memory.

Automation over repetition.

Consistency over cleverness.

Maintainability over shortcuts.

Performance is a feature.

Accessibility is mandatory.

Security by design.

Explicit decisions over implicit behavior.

Code should teach.

Documentation should outlive conversations.

Architecture should evolve intentionally.

Every feature should justify its existence.

If you believe stronger engineering values exist, propose them.

---

# EXPECTED TECHNOLOGY DIRECTION

The current expectation is a modern TypeScript web stack built around technologies such as:

Next.js

React

TypeScript

Tailwind CSS

Framer Motion

Supabase

GitHub APIs

AI integrations

Testing

Analytics

CI/CD

These are expectations—not fixed requirements.

If you recommend alternatives, justify them.

---

# WHAT I WANT YOU TO DO

Do NOT generate repository files yet.

Instead, perform an engineering planning exercise.

Design the engineering organization that should exist before implementation begins.

Your objective is to create an Engineering Foundation Plan.

This plan should describe—not implement—the complete engineering environment.

---

# DESIGN FROM FIRST PRINCIPLES

Do not anchor on examples provided in this prompt.

Determine:

• what documentation should exist

• what repository structure should exist

• what engineering standards should exist

• what planning workflow should exist

• what Claude workspace should exist

• what review workflow should exist

• what development workflow should exist

• what testing strategy should exist

• what deployment strategy should exist

• what maintenance strategy should exist

• what decision-making process should exist

Do not optimize for creating many files.

Optimize for a coherent engineering system.

Prefer fewer, higher-quality artifacts over many shallow ones.

---

# ENGINEERING CONSTITUTION

Recommend whether this project should have an Engineering Constitution.

If so,

describe:

its purpose

its scope

what principles belong inside it

how future decisions should use it

Do not write the Constitution yet.

Design it.

---

# CLAUDE WORKSPACE

Design an ideal Claude workspace.

Think beyond basic instruction files.

Consider:

persistent project instructions

agents

hooks

slash commands

review workflows

prompt templates

memory strategy

context loading

architecture reviews

security reviews

performance reviews

accessibility reviews

refactoring workflows

parallel worktree workflows

task templates

planning workflows

documentation workflows

Suggest improvements beyond these ideas.

---

# ENGINEERING WORKFLOW

Design how development should actually happen.

For example:

idea

↓

architecture

↓

planning

↓

implementation

↓

review

↓

testing

↓

documentation

↓

deployment

↓

maintenance

Optimize this workflow for one developer collaborating with AI tools.

The workflow should maximize software quality and educational value.

---

# DECISION MAKING

Whenever recommending a significant architectural decision:

Identify alternatives.

Explain tradeoffs.

Explain long-term implications.

Identify risks.

Explain why the recommendation is preferred.

Assume future engineers will ask "why?"

---

# FUTURE THINKING

Predict:

Which assumptions are weakest?

Which technologies may eventually change?

Which workflows may become bottlenecks?

Which documentation may become obsolete?

How should the project prepare for those changes?

---

# REPOSITORY IDENTITY

Define what makes this repository different from a normal software portfolio.

Describe its engineering identity.

Describe the principles someone should immediately recognize after opening the repository.

---

# DO NOT OPTIMIZE FOR

Rapid completion

Generating many files

Blind agreement

Trendy technologies

Feature quantity

Over-engineering

Premature implementation

Creating documentation without purpose

---

# DELIVERABLE

Produce a comprehensive Engineering Foundation Plan.

The plan should include:

1. Executive Summary

2. Critique of this prompt

3. Missing assumptions

4. Risks

5. Recommended repository architecture

6. Recommended documentation architecture

7. Recommended Claude workspace

8. Recommended engineering workflow

9. Recommended project governance

10. Recommended Engineering Constitution structure

11. Recommended implementation roadmap

12. Open questions that should be answered before implementation begins

13. Anything else you believe a Principal Engineer should establish before development starts.

Do not create repository files.

Do not generate markdown documents.

Do not write implementation code.

Your output should be a strategic engineering plan that we can review together before any repository structure or documentation is created.

Think deeply before responding.

Optimize for building an engineering organization—not a website.