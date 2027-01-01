import assert from "node:assert/strict";
import { test } from "node:test";

import { createElement } from "react";
import { renderToString } from "react-dom/server";

import { useComboBox } from "../src/hooks/useComboBox.ts";

/** Renders the hook once on the server and returns what it returned. */
const run = (options) => {
  let result;
  const Probe = () => {
    result = useComboBox(options);
    return null;
  };
  renderToString(createElement(Probe));
  return result;
};

const FRUIT = ["Apple", "Apricot", "Banana", "Cherry"];

test("filters the options by the typed text and ranks them", () => {
  const combo = run({ options: FRUIT, defaultInputValue: "ap" });
  assert.deepEqual(
    combo.matches.map((m) => m.label),
    ["Apple", "Apricot"],
  );
  assert.equal(combo.inputValue, "ap");
});

test("starts closed and open only when asked", () => {
  assert.equal(run({ options: FRUIT }).isOpen, false);
  assert.equal(run({ options: FRUIT, defaultOpen: true }).isOpen, true);
});

test("a committed value resolves to its option and marks it selected", () => {
  const combo = run({
    options: [
      { label: "Apple", value: "a" },
      { label: "Banana", value: "b" },
    ],
    defaultValue: "b",
  });
  assert.equal(combo.selectedValue, "b");
  assert.equal(combo.selectedOption.label, "Banana");
  assert.equal(combo.isOptionSelected(1), true);
  assert.equal(combo.isOptionSelected(0), false);
});

test("a disabled option cannot be committed", () => {
  const combo = run({
    options: FRUIT,
    getOptionDisabled: (option) => option === "Banana",
  });
  const index = combo.matches.findIndex((m) => m.label === "Banana");
  assert.equal(combo.isOptionDisabled(index), true);
  assert.equal(combo.isOptionDisabled(0), false);
});

test("caps the rendered results and says so", () => {
  const many = Array.from({ length: 150 }, (_, i) => `Item ${String(i)}`);
  const combo = run({ options: many });
  assert.equal(combo.matches.length, 100);
  assert.equal(combo.truncated, true);
  assert.equal(run({ options: many, maxResults: 200 }).truncated, false);
});

test("the input props carry the text and the disabled state", () => {
  const input = run({
    options: FRUIT,
    defaultInputValue: "b",
    disabled: true,
  }).getInputProps();
  assert.equal(input.value, "b");
  assert.equal(input.editable, false);
  assert.equal(input.returnKeyType, "done");
});

test("a submit handler turns the return key into search", () => {
  const input = run({
    options: FRUIT,
    onSubmitQuery: () => undefined,
  }).getInputProps();
  assert.equal(input.returnKeyType, "search");
});

test("a remote search ignores the options and starts empty", () => {
  const combo = run({
    options: FRUIT,
    onSearch: () => Promise.resolve([]),
  });
  assert.equal(combo.matches.length, 0);
});
