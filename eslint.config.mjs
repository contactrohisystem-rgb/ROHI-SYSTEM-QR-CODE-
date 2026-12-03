// @ts-check

import nextConfig from "eslint-config-next/core-web-vitals";

/** @type {import('eslint').Linter.Config[]} */
const config = [
  ...nextConfig,
  {
    // Build and test output beyond the ignores already provided by
    // eslint-config-next (.next, out, build, next-env.d.ts).
    ignores: [
      "coverage/**",
      "test-results/**",
      "playwright-report/**",
      "blob-report/**",
      "playwright/.cache/**",
    ],
  },
];

export default config;
