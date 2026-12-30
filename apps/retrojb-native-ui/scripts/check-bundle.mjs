// Bundles the app with Metro and reports what Uniwind did with the shared
// tokens and recipes. Answers, without a device:
//
//   1. Did Uniwind report errors while compiling `src/global.css`?
//   2. Which colour tokens came out as `#000000`? That is what Uniwind emits
//      when it cannot convert a colour (for example `light-dark()`), so it
//      fails silently as black rather than as a missing value.
//   3. Which classes the recipes emit have no compiled style?
//
// It does not tell you how a class renders. Open the app and read the
// "Probes" section for that.
//
// Usage: node scripts/check-bundle.mjs   (exit 1 when 1 or 2 find anything)
import { spawnSync } from "node:child_process";
import {
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

import { collectClasses } from "../../../packages/ui-native/scripts/collect-classes.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "temp/check-bundle");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const run = spawnSync(
  "npx",
  ["expo", "export", "--platform", "ios", "--no-bytecode", "--output-dir", out],
  {
    cwd: root,
    encoding: "utf8",
    env: { ...process.env, CI: "1", EXPO_NO_TELEMETRY: "1" },
  },
);
const ANSI = /\x1b\[[0-9;]*m/g;
const log = `${run.stdout}${run.stderr}`.replace(ANSI, "");
writeFileSync(join(out, "metro.log"), log);

if (run.status !== 0) {
  console.error(
    `expo export failed (exit ${run.status}). See ${join(out, "metro.log")}`,
  );
  console.error(log.split("\n").slice(-20).join("\n"));
  process.exit(1);
}

// 1. Uniwind diagnostics.
const errors = new Map();
for (const m of log.matchAll(
  /Uniwind (Error|Warning) \[([^\]]+)\] - ([^\n]*)/g,
)) {
  const key = `${m[1]} [${m[2]}] ${m[3].replace(/\{.*$/, "").trim()}`;
  errors.set(key, (errors.get(key) ?? 0) + 1);
}

// 2. and 3. need the generated stylesheet, which lives in the JS bundle.
const jsDir = join(out, "_expo/static/js/ios");
const bundle = readFileSync(
  join(
    jsDir,
    readdirSync(jsDir).find((f) => f.endsWith(".js")),
  ),
  "utf8",
);

const black = [...bundle.matchAll(/"(--[a-z0-9-]+)":t=>"#000000"/g)].map(
  (m) => m[1],
);

// The bundle is minified, so a key that is a valid identifier (`border`,
// `relative`) is written bare and every other key is quoted.
const compiled = (cls) =>
  bundle.includes(`${JSON.stringify(cls)}:[{entries`) ||
  (/^[a-z]+$/.test(cls) && bundle.includes(`${cls}:[{entries`));
const missing = {};
for (const [name, { classes }] of Object.entries(collectClasses())) {
  missing[name] = {
    total: classes.length,
    missing: classes.filter((c) => !compiled(c)),
  };
}

console.log("1. Uniwind diagnostics");
if (errors.size === 0) console.log("   none");
for (const [msg, n] of errors) console.log(`   ${n} x ${msg}`);

console.log(`\n2. Colour tokens compiled to #000000: ${black.length}`);
if (black.length > 0) console.log(`   ${black.join(" ")}`);

console.log("\n3. Recipe classes with no compiled style");
for (const [name, r] of Object.entries(missing)) {
  console.log(
    `   ${name}: ${r.missing.length} of ${r.total}${r.missing.length ? "  " + r.missing.join(" ") : ""}`,
  );
}

console.log(`\nFull Metro log: ${join(out, "metro.log")}`);
process.exit(errors.size > 0 || black.length > 0 ? 1 : 0);
