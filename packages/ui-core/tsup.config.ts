import { defineConfig } from "tsup";

/**
 * One JavaScript file per source module, with declarations from `tsc` and
 * specifiers rewritten by `tsc-alias`, as in `packages/ui`. See that package's
 * `tsup.config.ts` for why each choice was made; the two differ only in that
 * this package has no React and no `"use client"` to preserve.
 */
export default defineConfig({
  entry: ["src/**/*.ts"],
  format: ["esm"],
  bundle: false,
  dts: false,
  sourcemap: true,
  clean: true,
  target: "es2022",
  treeshake: false,
  onSuccess: "npm run build:types && npm run build:specifiers",
});
