import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  // ADR-0002: content/ is read only through lib/content/, and only through
  // its public barrel (@/lib/content), never a deep import into internals.
  {
    files: ["**/*.{ts,tsx}"],
    ignores: ["lib/content/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["**/content/*", "@/content", "@/content/*"],
              message:
                "Import content through @/lib/content, not directly from content/ (docs/adr/0002).",
            },
            {
              group: ["**/lib/content/*", "!@/lib/content"],
              message:
                "Import from the @/lib/content barrel, not its internal files (docs/adr/0002).",
            },
          ],
        },
      ],
    },
  },
]);

export default eslintConfig;
