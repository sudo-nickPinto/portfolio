/**
 * The one access module for repository content (docs/adr/0002). Application
 * code must import content through here, never read `content/` directly —
 * enforced by the eslint rule in eslint.config.mjs.
 */
export * from "./projects";
export * from "./about";
export * from "./resume";
export * from "./other-work";
