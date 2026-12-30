import assert from "node:assert/strict";
import { test } from "node:test";

import { formatPercent, resolveProgress } from "../dist/index.js";

test("clamps into the range and reports where it sits", () => {
  assert.deepEqual(resolveProgress(150, 0, 100), {
    value: 100,
    min: 0,
    max: 100,
    percent: 100,
  });
  assert.equal(resolveProgress(3, 0, 10)?.percent, 30);
  assert.equal(resolveProgress(-5, 0, 100)?.value, 0);
});

test("a missing or non-finite value is indeterminate, not 0%", () => {
  assert.equal(resolveProgress(undefined, 0, 100), null);
  assert.equal(resolveProgress(null, 0, 100), null);
  assert.equal(resolveProgress(Number.NaN, 0, 100), null);
});

test("a range with no width is 0%", () => {
  assert.equal(resolveProgress(5, 5, 5)?.percent, 0);
});

test("the readout rounds down and absorbs float noise", () => {
  const read = (value) => formatPercent(resolveProgress(value, 0, 100));
  assert.equal(read(99.6), "99%");
  assert.equal(read(100), "100%");
  assert.equal(
    formatPercent({ value: 0, min: 0, max: 1, percent: 28.999999999999996 }),
    "29%",
  );
});
