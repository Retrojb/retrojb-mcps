// Fails when `dist/recipes.js` or `dist/hooks/index.js`, or anything they import,
// reaches a component or an import outside the allow-list. That is the contract
// of `@retrojb/ui/recipes` and `/hooks`: a renderer without a DOM can import
// them. (`"use client"` is not checked: outside React Server Components it is
// a no-op string.) See `src/recipes.ts`.
//
// It reads the built files rather than the source, because that is what a
// consumer resolves. Run it after `npm run build`.
import { readFileSync, existsSync } from "node:fs";
import { dirname, resolve, relative } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const dist = resolve(dirname(fileURLToPath(import.meta.url)), "../dist");
const entries = ["recipes.js", "hooks/index.js"];

// Bare specifiers a DOM-free entry may import.
const ALLOWED = new Set(["react", "tailwind-variants", "tailwind-merge"]);

const IMPORT =
  /(?:^|\n)\s*(?:import|export)\s[^"']*?from\s*["']([^"']+)["']|(?:^|\n)\s*import\s*["']([^"']+)["']/g;

const seen = new Set();
const problems = [];

const visit = (file, via) => {
  if (seen.has(file)) return;
  seen.add(file);
  if (!existsSync(file)) {
    problems.push(
      `${relative(dist, via)} imports ${relative(dist, file)}, which is missing`,
    );
    return;
  }
  const src = readFileSync(file, "utf8");
  for (const m of src.matchAll(IMPORT)) {
    const spec = m[1] ?? m[2];
    if (spec.startsWith(".")) {
      if (spec.endsWith(".tsx") || /\/[A-Z][A-Za-z]+\.js$/.test(spec)) {
        problems.push(
          `${relative(dist, file)} imports component module ${spec}`,
        );
      }
      visit(resolve(dirname(file), spec), file);
    } else if (!ALLOWED.has(spec)) {
      problems.push(
        `${relative(dist, file)} imports ${spec}, not in the allow-list`,
      );
    }
  }
};

for (const entry of entries) visit(resolve(dist, entry), resolve(dist, entry));

if (problems.length > 0) {
  console.error(`check:recipes-entry failed:\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.log(
  `check:recipes-entry ok: ${seen.size} modules reachable, none need the DOM.`,
);
