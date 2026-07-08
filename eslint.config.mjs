import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // The no-unescaped-entities rule flags literal " and ' in JSX text across the
  // content-heavy guide pages. It is a stylistic rule; unescaped quotes render
  // correctly and are intentional in the prose voice. Disable it project-wide.
  { rules: { "react/no-unescaped-entities": "off" } },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
