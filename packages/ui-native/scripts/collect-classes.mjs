// The distinct classes each shared recipe can emit, over every variant
// combination, after the same text/box split the native components apply.
// Shared by `audit-classes.mjs` (static review) and the Expo app's
// `check-bundle.mjs` (what Metro actually compiled).
import { buttonStyle, paragraphStyles } from "@retrojb/ui/recipes";

import { splitTextClasses } from "../src/splitTextClasses.ts";

const product = (axes) =>
  Object.entries(axes).reduce(
    (acc, [key, values]) =>
      acc.flatMap((combo) => values.map((v) => ({ ...combo, [key]: v }))),
    [{}],
  );

const recipes = {
  Button: {
    fn: buttonStyle,
    combos: product({
      intent: ["primary", "secondary", "ghost", "danger"],
      size: ["sm", "md", "lg"],
      fullWidth: [false, true],
      elevated: [false, true],
    }),
  },
  Paragraph: {
    fn: paragraphStyles,
    combos: product({
      size: ["lg", "md", "sm"],
      tone: ["default", "muted"],
      measure: [false, true],
    }),
  },
};

/** @returns {Record<string, { combinations: number, classes: string[] }>} */
export const collectClasses = () => {
  const out = {};
  for (const [name, { fn, combos }] of Object.entries(recipes)) {
    const tokens = new Set();
    for (const combo of combos) {
      const { box, text } = splitTextClasses(fn(combo));
      for (const t of `${box} ${text}`.split(/\s+/).filter(Boolean))
        tokens.add(t);
    }
    out[name] = { combinations: combos.length, classes: [...tokens].sort() };
  }
  return out;
};
