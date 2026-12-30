import assert from "node:assert/strict";
import { test } from "node:test";

import { toMenuActions } from "../src/components/actions/dropdownMenu/toMenuActions.ts";

test("maps label, icon, checked and the three flags", () => {
  assert.deepEqual(
    toMenuActions([
      { id: "pin", label: "Pin", icon: "pin", checked: true },
      { id: "rm", label: "Delete", intent: "danger", disabled: true },
    ]),
    [
      {
        id: "pin",
        title: "Pin",
        image: "pin",
        state: "on",
        attributes: { destructive: false, disabled: false, hidden: false },
      },
      {
        id: "rm",
        title: "Delete",
        attributes: { destructive: true, disabled: true, hidden: false },
      },
    ],
  );
});

test("an unchecked entry is state off, and an entry with no checked has no state", () => {
  const [off, none] = toMenuActions([
    { id: "a", label: "A", checked: false },
    { id: "b", label: "B" },
  ]);
  assert.equal(off.state, "off");
  assert.equal("state" in none, false);
});

test("nested actions become subactions, inline only when asked", () => {
  const [submenu, section] = toMenuActions([
    { id: "m", label: "More", actions: [{ id: "x", label: "X" }] },
    {
      id: "s",
      label: "Sort",
      inline: true,
      actions: [{ id: "y", label: "Y" }],
    },
  ]);
  assert.equal(submenu.displayInline, false);
  assert.equal(submenu.subactions.length, 1);
  assert.equal(section.displayInline, true);
});
