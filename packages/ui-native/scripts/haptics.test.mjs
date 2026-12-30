import assert from "node:assert/strict";
import { test } from "node:test";

import { createHaptic } from "../src/haptics.ts";

const engine = (overrides = {}) => {
  const calls = [];
  const record = (name) => (arg) => {
    calls.push([name, arg]);
    return Promise.resolve();
  };
  return {
    calls,
    impactAsync: record("impact"),
    notificationAsync: record("notification"),
    selectionAsync: record("selection"),
    ImpactFeedbackStyle: {
      Light: "L",
      Medium: "M",
      Heavy: "H",
      Soft: "S",
      Rigid: "R",
    },
    NotificationFeedbackType: { Success: "ok", Warning: "warn", Error: "err" },
    ...overrides,
  };
};

test("maps each kind to the matching expo-haptics call", () => {
  const e = engine();
  const play = createHaptic(e);
  for (const kind of [
    "selection",
    "light",
    "medium",
    "heavy",
    "soft",
    "rigid",
    "success",
    "warning",
    "error",
  ]) {
    play(kind);
  }
  assert.deepEqual(e.calls, [
    ["selection", undefined],
    ["impact", "L"],
    ["impact", "M"],
    ["impact", "H"],
    ["impact", "S"],
    ["impact", "R"],
    ["notification", "ok"],
    ["notification", "warn"],
    ["notification", "err"],
  ]);
});

test("a rejected haptic does not become an unhandled rejection", async () => {
  const play = createHaptic(
    engine({ impactAsync: () => Promise.reject(new Error("unsupported")) }),
  );
  play("light");
  await new Promise((resolve) => setImmediate(resolve));
});

test("a haptic that throws synchronously does not throw", () => {
  const play = createHaptic(
    engine({
      selectionAsync: () => {
        throw new Error("no engine");
      },
    }),
  );
  assert.doesNotThrow(() => play("selection"));
});
