import assert from "node:assert/strict";
import { test } from "node:test";

import { createElement } from "react";

import { CONTAINER_BREAKPOINTS } from "@retrojb/ui-core";

import { cardStyles } from "../src/components/containers/card/styles.ts";
import { isTextContent } from "../src/utils/isTextContent.ts";

test("text children include the array JSX makes from `Label: {n}`", () => {
  assert.equal(isTextContent("plain"), true);
  assert.equal(isTextContent(["Presses: ", "3"]), true);
  assert.equal(isTextContent(7), true);
});

test("elements, empty and mixed children are not text", () => {
  assert.equal(isTextContent(null), false);
  assert.equal(isTextContent(undefined), false);
  assert.equal(isTextContent(["a", createElement("span")]), false);
});

test("a card title keeps a size and a colour", () => {
  for (const size of ["sm", "md"]) {
    const title = cardStyles({ size }).title();
    assert.match(title, /text-title-(sm|md)/);
    assert.match(title, /text-foreground/);
  }
});

test("a horizontal card is a row only once it is wide", () => {
  const narrow = cardStyles({ orientation: "horizontal", wide: false });
  const wide = cardStyles({ orientation: "horizontal", wide: true });
  assert.doesNotMatch(narrow.layout(), /flex-row/);
  assert.match(wide.layout(), /flex-row/);
  assert.match(wide.media(), /w-2\/5/);
});

test("the container widths are 24rem and 28rem at a 16px root", () => {
  assert.deepEqual({ ...CONTAINER_BREAKPOINTS }, { sm: 384, md: 448 });
});
