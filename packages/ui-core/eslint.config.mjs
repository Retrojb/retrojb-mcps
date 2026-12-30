import { config } from "@retrojb/eslint-config/base";
import tsdoc from "eslint-plugin-tsdoc";

/**
 * The shared TypeScript config, plus TSDoc syntax checking. No React config:
 * this package imports neither React nor the DOM.
 *
 * @type {import("eslint").Linter.Config[]}
 */
export default [
  ...config,
  {
    files: ["src/**/*.ts"],
    plugins: { tsdoc },
    rules: { "tsdoc/syntax": "error" },
  },
];
