import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

// Reads the built file, so run `npm run build -w @retrojb/tokens` first.
const scales = JSON.parse(
  readFileSync(
    new URL("../../tokens/dist/density.json", import.meta.url),
    "utf8",
  ),
);

test("all three densities define the same eleven --space-* variables", () => {
  const names = Object.keys(scales.comfort);
  assert.equal(names.length, 11);
  assert.deepEqual(Object.keys(scales.compact), names);
  assert.deepEqual(Object.keys(scales.spacious), names);
  assert.ok(names.every((name) => /^--space-\d+$/.test(name)));
});

test("compact never exceeds comfort and comfort never exceeds spacious", () => {
  for (const name of Object.keys(scales.comfort)) {
    assert.ok(scales.compact[name] <= scales.comfort[name], `${name} compact`);
    assert.ok(
      scales.comfort[name] <= scales.spacious[name],
      `${name} spacious`,
    );
  }
});

test("comfort is the 4px scale the web uses, in pixels", () => {
  assert.equal(scales.comfort["--space-1"], 4);
  assert.equal(scales.comfort["--space-4"], 16);
  assert.equal(scales.comfort["--space-10"], 64);
});
