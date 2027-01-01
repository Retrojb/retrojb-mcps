// Starts Metro with one section and theme, opens the app in the booted iOS
// simulator, waits for the bundle and saves a screenshot. The simulator cannot
// be tapped or scrolled from a script, so the section and theme are chosen with
// environment variables that Metro inlines (see `src/LabScreen.tsx` and `src/app/_layout.tsx`).
//
// Usage: node scripts/screenshot.mjs <section> [light|dark] [name]
//   section: buttons | paragraph | shadows | density | overlays | probes | all
// Set SHEET=open to present the bottom sheet in the overlays section.
// Set DENSITY=compact|comfort|spacious in the environment to start at that density.
//
// Needs a booted simulator with Expo Go installed. Writes temp/shots/<name>.png.
import { spawn, spawnSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const [section = "all", theme = "light", name = `${section}-${theme}`] =
  process.argv.slice(2);
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const PORT = "8099";
const shots = join(root, "temp/shots");
mkdirSync(shots, { recursive: true });

const booted = spawnSync(
  "xcrun",
  ["simctl", "list", "devices", "booted", "-j"],
  { encoding: "utf8" },
);
const device = Object.values(JSON.parse(booted.stdout).devices).flat()[0];
if (!device) {
  console.error(
    "No booted simulator. Boot one with `xcrun simctl boot <udid>`.",
  );
  process.exit(1);
}

const metro = spawn("npx", ["expo", "start", "--port", PORT, "--clear"], {
  cwd: root,
  env: {
    ...process.env,
    CI: "1",
    EXPO_NO_TELEMETRY: "1",
    EXPO_PUBLIC_SECTION: section === "all" ? "" : section,
    EXPO_PUBLIC_THEME: theme,
    EXPO_PUBLIC_SHEET: process.env.SHEET ?? "",
    EXPO_PUBLIC_DENSITY: process.env.DENSITY ?? "",
  },
});

let log = "";
const waitFor = (text, ms) =>
  new Promise((ok, fail) => {
    const started = Date.now();
    const tick = setInterval(() => {
      if (log.includes(text)) (clearInterval(tick), ok());
      else if (Date.now() - started > ms)
        (clearInterval(tick),
          fail(new Error(`Timed out waiting for "${text}"`)));
    }, 250);
  });
metro.stdout.on("data", (d) => (log += d));
metro.stderr.on("data", (d) => (log += d));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let code = 0;
try {
  await waitFor("Waiting on", 90_000);
  spawnSync("xcrun", ["simctl", "terminate", device.udid, "host.exp.Exponent"]);
  spawnSync("xcrun", [
    "simctl",
    "openurl",
    device.udid,
    `exp://127.0.0.1:${PORT}`,
  ]);
  await waitFor("Bundled", 120_000);
  await sleep(6_000);
  const file = join(shots, `${name}.png`);
  spawnSync("xcrun", ["simctl", "io", device.udid, "screenshot", file]);
  console.log(file);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  console.error(
    log
      .replace(/\x1b\[[0-9;]*m/g, "")
      .split("\n")
      .slice(-15)
      .join("\n"),
  );
  code = 1;
} finally {
  metro.kill("SIGTERM");
  await sleep(500);
}
process.exit(code);
