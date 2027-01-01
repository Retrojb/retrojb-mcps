// Takes the simulator screenshots the Storybook "React Native" pages show, in
// light and dark, and writes them beside each page's MDX, scaled down.
//
// Usage: node scripts/doc-shots.mjs [Component ...]
//   No argument retakes every entry in SHOTS. A name retakes that one only.
//
// Rerun it after any change that alters how a native component looks: its
// recipe in @retrojb/ui-core, its native component or styles, the tokens, or
// the lab section it is shown in. Each run starts Metro and takes about a
// minute per image. Needs the booted simulator that `screenshot.mjs` needs.
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const stories = resolve(root, "../retrojb-storybook/src/stories");

/**
 * One entry per component with a React Native docs page. `section` is the lab
 * section (`EXPO_PUBLIC_SECTION`) that shows it, `env` any other lab variables,
 * and `group` the Storybook folder the page is in.
 */
const SHOTS = [{ component: "Button", group: "actions", section: "buttons" }];

/** The stored width in pixels. The simulator's 1179 is more than a page needs. */
const WIDTH = 600;

const wanted = process.argv.slice(2);
const entries =
  wanted.length === 0
    ? SHOTS
    : SHOTS.filter((shot) => wanted.includes(shot.component));
const unknown = wanted.filter((n) => !SHOTS.some((s) => s.component === n));
if (unknown.length > 0) {
  console.error(`No entry in SHOTS for: ${unknown.join(", ")}`);
  process.exit(1);
}

let failed = false;
for (const shot of entries) {
  const dir = join(stories, shot.group, "nativeDocs", "assets");
  mkdirSync(dir, { recursive: true });
  for (const theme of ["light", "dark"]) {
    const name = `doc-${shot.component}-${theme}`;
    const run = spawnSync(
      "node",
      ["scripts/screenshot.mjs", shot.section, theme, name],
      {
        cwd: root,
        env: { ...process.env, ...(shot.env ?? {}) },
        encoding: "utf8",
      },
    );
    if (run.status !== 0) {
      console.error(`${shot.component} ${theme}: ${run.stderr}`);
      failed = true;
      continue;
    }
    const out = join(dir, `${shot.component}-${theme}.png`);
    copyFileSync(join(root, "temp/shots", `${name}.png`), out);
    spawnSync("sips", ["--resampleWidth", String(WIDTH), out], {
      stdio: "ignore",
    });
    console.log(out);
  }
}
process.exit(failed ? 1 : 0);
