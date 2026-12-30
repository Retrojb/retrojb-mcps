import assert from "node:assert/strict";
import { test } from "node:test";

import { splitTextClasses } from "../src/splitTextClasses.ts";

test("moves text utilities, with and without variants, to the text side", () => {
  assert.deepEqual(
    splitTextClasses(
      "h-(--control-height-md) bg-accent text-accent-foreground text-label-md disabled:text-foreground-muted",
    ),
    {
      box: "h-(--control-height-md) bg-accent",
      text: "text-accent-foreground text-label-md disabled:text-foreground-muted",
    },
  );
});

test("does not treat other utilities that merely contain 'text' as text", () => {
  assert.deepEqual(splitTextClasses("whitespace-nowrap rounded-control"), {
    box: "whitespace-nowrap rounded-control",
    text: "",
  });
});

test("tolerates empty input and repeated whitespace", () => {
  assert.deepEqual(splitTextClasses("  "), { box: "", text: "" });
  assert.deepEqual(splitTextClasses("a   text-b"), {
    box: "a",
    text: "text-b",
  });
});
