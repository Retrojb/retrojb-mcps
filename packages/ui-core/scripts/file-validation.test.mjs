import assert from "node:assert/strict";
import { test } from "node:test";

import {
  formatBytes,
  initialsFor,
  matchesAccept,
  validateFiles,
} from "../dist/index.js";

const file = (name, type, size) => ({ name, type, size });

test("accept matches extensions, exact types and wildcards, case-blind", () => {
  assert.equal(matchesAccept("a.PDF", "application/pdf", ".pdf"), true);
  assert.equal(matchesAccept("a", "image/png", "image/*"), true);
  assert.equal(matchesAccept("a", "image/png", "image/jpeg"), false);
  assert.equal(matchesAccept("a", "text/plain", ""), true);
  assert.equal(matchesAccept("a", "text/plain", "image/*, .pdf"), false);
});

test("files are split by type, size and count, in that order", () => {
  const { accepted, rejected } = validateFiles(
    [
      file("a.png", "image/png", 10),
      file("b.txt", "text/plain", 10),
      file("c.png", "image/png", 5000),
      file("d.png", "image/png", 10),
      file("e.png", "image/png", 10),
    ],
    { accept: "image/*", maxSize: 1000, maxFiles: 2 },
  );
  assert.deepEqual(
    accepted.map((f) => f.name),
    ["a.png", "d.png"],
  );
  assert.deepEqual(
    rejected.map((r) => [r.file.name, r.reason]),
    [
      ["b.txt", "type"],
      ["c.png", "size"],
      ["e.png", "count"],
    ],
  );
});

test("files already selected count towards the limit", () => {
  const { accepted, rejected } = validateFiles([file("a", "x/y", 1)], {
    maxFiles: 2,
    alreadySelected: 2,
  });
  assert.equal(accepted.length, 0);
  assert.equal(rejected[0].reason, "count");
});

test("byte sizes are rounded to one decimal under 10 and none above", () => {
  assert.equal(formatBytes(0, "en"), "0 B");
  assert.equal(formatBytes(1536, "en"), "1.5 KB");
  assert.equal(formatBytes(10 * 1024 * 1024, "en"), "10 MB");
});

test("initials are the first letters of the first and last word", () => {
  assert.equal(initialsFor("Ada Lovelace", undefined), "AL");
  assert.equal(initialsFor("Ada Augusta King Lovelace", undefined), "AL");
  assert.equal(initialsFor("Plato", undefined), "P");
  assert.equal(initialsFor("  ", undefined), "");
  assert.equal(initialsFor("Ada Lovelace", "xyz"), "xy");
});
