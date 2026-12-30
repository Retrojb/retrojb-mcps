// Fails when `dist` imports anything outside the allow-list, or when a source
// file names a DOM, React or React Native module. That is the contract of
// `@retrojb/ui-core`: both renderers can import it. Run after `npm run build`.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import console from "node:console";
import process from "node:process";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const ALLOWED = new Set(["tailwind-variants", "tailwind-merge"]);
const FORBIDDEN =
  /^(react|react-dom|react-native|expo|uniwind|lucide-react)(\/|$)/;
const IMPORT =
  /(?:^|\n)\s*(?:import|export)\s[^"']*?from\s*["']([^"']+)["']|(?:^|\n)\s*import\s*["']([^"']+)["']/g;

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

const problems = [];
for (const file of [
  ...walk(join(root, "src")),
  ...walk(join(root, "dist")).filter((f) => f.endsWith(".js")),
]) {
  if (file.endsWith(".tsx"))
    problems.push(`${relative(root, file)} is a .tsx file`);
  if (!/\.(ts|js)$/.test(file) || file.endsWith(".d.ts")) continue;
  const source = readFileSync(file, "utf8");
  for (const match of source.matchAll(IMPORT)) {
    const specifier = match[1] ?? match[2];
    if (specifier.startsWith(".")) continue;
    if (FORBIDDEN.test(specifier) || !ALLOWED.has(specifier)) {
      problems.push(`${relative(root, file)} imports ${specifier}`);
    }
  }
}

if (problems.length > 0) {
  console.error(`check:pure failed:\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.log(
  "check:pure ok: only tailwind-variants and tailwind-merge are imported.",
);
