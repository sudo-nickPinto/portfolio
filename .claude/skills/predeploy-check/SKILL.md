---
name: predeploy-check
description: Runs the full local quality gate for this portfolio repo (lint, typecheck, unit tests, e2e/a11y tests, build) in sequence and reports pass/fail on each. Use before any push to main, or when asked "is this ready to ship" / "will CI pass."
---

Run these in order and report a clear pass/fail line for each — don't stop at the first
failure without reporting the rest as "not run," and don't summarize as "all good" unless
every step actually passed:

```
npm run lint
npm run typecheck
npm run test:unit
npm run test:e2e
npm run build
```

This is the same gate `.github/workflows/ci.yml` runs on every push to `main` — a red result
here is exactly what CI would show, so treat a failure the same way you'd treat a red CI run:
find the root cause and fix it, don't skip the check or push anyway.

This skill only *checks* readiness — it never pushes, force-pushes, or triggers a deploy. If
everything above is green and the user wants to actually ship, that's the `deployment`
agent's job, and it will ask for explicit confirmation before pushing or deploying.
