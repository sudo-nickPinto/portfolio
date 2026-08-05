/**
 * Every route that should exist in production. Extended as pages are added
 * (docs/adr/0003) — the E2E and accessibility suites both iterate this list,
 * so a new route is covered by adding it here once.
 */
export const ROUTES = ["/", "/projects", "/about", "/resume"] as const;
