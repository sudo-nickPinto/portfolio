---
name: phase-gate-check
description: Checks whether this portfolio repo's Phase 6 gate is clear — greps content/ for placeholder-status entries (DOBLE, the YouTube project, other-work) and reports what's still blocking. Use when asked "are we ready for Phase 6," "what's left before the next phase," or similar readiness questions.
---

Run this and report the result plainly — file paths and, for each, what's blocking it
(placeholders end their MDX body with an italicized note naming the concrete blocker, e.g.
"GitHub repo needs cleanup" or "screenshot pending"):

```
grep -rn 'status: "placeholder"' content/
```

- **No matches:** the Phase 6 gate is clear — say so plainly, don't hedge.
- **Matches found:** list each file and read its MDX body's closing note (a blockquote or
  italic line) to report *why* it's still a placeholder, not just that it is. Per the Phase 4
  plan, Phase 6 does not start until DOBLE, the YouTube network-analysis project, and both
  `content/other-work/*.mdx` entries are all `status: "complete"`.

Do not treat this as a reason to edit content yourself — this skill reports status, it
doesn't resolve the gate. Resolving it requires real assets (a cleaned-up GitHub repo, a
demo video, screenshots) that only the site owner can supply.
