import assert from "node:assert/strict";
import { test } from "node:test";

import {
  clampNumber,
  decimalsOf,
  parseNumber,
  percentOf,
  snapToStep,
} from "../dist/index.js";

test("decimals are counted from the number's text", () => {
  assert.equal(decimalsOf(1), 0);
  assert.equal(decimalsOf(0.25), 2);
  assert.equal(decimalsOf(10), 0);
});

test("typed text is a number, null when empty, undefined when not a number", () => {
  assert.equal(parseNumber(" 3.5 "), 3.5);
  assert.equal(parseNumber(""), null);
  assert.equal(parseNumber("   "), null);
  assert.equal(parseNumber("abc"), undefined);
  assert.equal(parseNumber("Infinity"), undefined);
});

test("a typed value is rounded to the step's precision and clamped, not snapped", () => {
  const range = { min: 0, max: 10, step: 0.5 };
  assert.equal(clampNumber(2.34, range), 2.3);
  assert.equal(clampNumber(-4, range), 0);
  assert.equal(clampNumber(99, range), 10);
  assert.equal(clampNumber(2.5, { step: 1 }), 3);
  assert.equal(clampNumber(2.5, { step: 0.5 }), 2.5);
});

test("a dragged value snaps to the nearest step from the minimum", () => {
  assert.equal(snapToStep(37, { min: 0, max: 100, step: 10 }), 40);
  assert.equal(snapToStep(3, { min: 1, max: 9, step: 2 }), 3);
  assert.equal(snapToStep(0.3, { min: 0, max: 1, step: 0.25 }), 0.25);
  assert.equal(snapToStep(500, { min: 0, max: 100, step: 10 }), 100);
});

test("a position is a percentage of the range, and zero for an empty range", () => {
  assert.equal(percentOf(25, 0, 100), 25);
  assert.equal(percentOf(5, 0, 10), 50);
  assert.equal(percentOf(5, 5, 5), 0);
});
