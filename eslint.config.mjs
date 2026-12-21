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
    // Vendored agent skills, not app code.
    ".claude/**",
    ".agents/**",
    // The brand film's source: browser modules for the Lemo-Opuscar renderer, not app code.
    "letsfixwp-film/**",
    // The About film's Hyperframes source, with vendored gsap.min.js: not app code.
    "watch-a-rescue/**",
  ]),
]);

export default eslintConfig;
