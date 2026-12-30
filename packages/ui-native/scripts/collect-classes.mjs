// The distinct classes each shared recipe can emit, over every variant
// combination, after the same text/box split the native components apply.
// Shared by `audit-classes.mjs` (static review) and the Expo app's
// `check-bundle.mjs` (what Metro actually compiled).
//
// The typography recipes come from `@retrojb/ui-core`, plus the native layers in
// `src/components/**/styles.ts` where a component has one.
import {
  ALERT_DISMISS,
  buttonStyle,
  codeStyles,
  emphasisStyles,
  headingStyles,
  inlineAlertStyles,
  toastAlertStyles,
  paragraphStyles,
  referenceStyles,
  strongStyles,
} from "@retrojb/ui-core";

import { bannerStyles } from "../src/components/alerts/banner/styles.ts";
import { progressBarStyles } from "../src/components/alerts/progressBar/styles.ts";
import { skeletonStyles } from "../src/components/alerts/skeleton/styles.ts";
import { toastRegionStyles } from "../src/components/alerts/toastAlert/styles.ts";
import { fabStyles } from "../src/components/actions/FAB/styles.ts";
import { codeBlockStyles } from "../src/components/typography/body/code/styles.ts";
import {
  listItemStyles,
  listStyles,
  markerStyles,
} from "../src/components/typography/body/lists/styles.ts";
import { splitTextClasses } from "../src/splitTextClasses.ts";

const product = (axes) =>
  Object.entries(axes).reduce(
    (acc, [key, values]) =>
      acc.flatMap((combo) => values.map((v) => ({ ...combo, [key]: v }))),
    [{}],
  );

const HEADING_SIZES = [
  "display",
  "heading-xl",
  "heading-lg",
  "heading-md",
  "heading-sm",
  "heading-xs",
];
const heading = (fn) => ({
  classes: (combo) => [fn(combo)],
  combos: product({ size: HEADING_SIZES }),
});
const slots = (fn, names) => (combo) => {
  const s = fn(combo);
  return names.map((n) => s[n]() ?? "");
};

const recipes = {
  Button: {
    classes: (combo) => [buttonStyle(combo)],
    combos: product({
      intent: ["primary", "secondary", "ghost", "danger"],
      size: ["sm", "md", "lg"],
      fullWidth: [false, true],
      elevated: [false, true],
    }),
  },
  FAB: {
    classes: slots(fabStyles, ["root", "button"]),
    combos: product({
      intent: ["primary", "secondary"],
      size: ["md", "lg"],
      extended: [false, true],
      position: ["fixed", "absolute"],
      placement: ["bottom-end", "bottom-start", "top-end", "top-start"],
    }),
  },
  InlineAlert: {
    classes: slots(inlineAlertStyles, [
      "root",
      "box",
      "content",
      "label",
      "message",
    ]),
    combos: product({
      tone: ["info", "success", "caution", "danger"],
      size: ["sm", "md"],
    }),
  },
  AlertDismiss: {
    classes: () => [[...ALERT_DISMISS, "active:text-foreground"].join(" ")],
    combos: [{}],
  },
  ToastAlert: {
    classes: slots(toastAlertStyles, ["box", "content", "label", "message"]),
    combos: product({ tone: ["info", "success", "caution", "danger"] }),
  },
  ToastRegion: {
    classes: (combo) => [toastRegionStyles(combo)],
    combos: product({
      placement: ["top-start", "top-end", "bottom-start", "bottom-end"],
    }),
  },
  ProgressBar: {
    classes: slots(progressBarStyles, [
      "root",
      "header",
      "label",
      "value",
      "track",
      "indicator",
      "description",
    ]),
    combos: product({
      size: ["sm", "md", "lg"],
      tone: ["info", "success", "caution", "danger"],
      fullWidth: [true, false],
      indeterminate: [false, true],
    }),
  },
  Skeleton: {
    classes: slots(skeletonStyles, ["group", "shape", "lines"]),
    combos: product({
      shape: ["rect", "circle", "text"],
      size: ["sm", "md", "lg"],
    }),
  },
  Banner: {
    classes: slots(bannerStyles, [
      "root",
      "row",
      "content",
      "heading",
      "toggle",
      "chevron",
      "body",
      "dismiss",
    ]),
    combos: product({ tone: ["info", "success", "caution", "danger"] }),
  },
  Paragraph: {
    classes: (combo) => [paragraphStyles(combo)],
    combos: product({
      size: ["lg", "md", "sm"],
      tone: ["default", "muted"],
      measure: [false, true],
    }),
  },
  // The five named headings differ from this recipe only in their default
  // `size`, and every size is covered here.
  Heading: heading(headingStyles),
  Strong: { classes: () => [strongStyles()], combos: [{}] },
  Emphasis: { classes: () => [emphasisStyles()], combos: [{}] },
  Code: { classes: () => [codeStyles()], combos: [{}] },
  CodeBlock: {
    classes: () => {
      const s = codeBlockStyles();
      return [s.root(), s.content(), s.code()];
    },
    combos: [{}],
  },
  Reference: {
    classes: slots(referenceStyles, ["root", "quote", "attribution", "work"]),
    combos: product({ size: ["lg", "md"] }),
  },
  List: {
    classes: (combo) => [listStyles(combo), listItemStyles(), markerStyles()],
    combos: product({ size: ["lg", "md", "sm"], ordered: [false, true] }),
  },
};

/** @returns {Record<string, { combinations: number, classes: string[] }>} */
export const collectClasses = () => {
  const out = {};
  for (const [name, { classes, combos }] of Object.entries(recipes)) {
    const tokens = new Set();
    for (const combo of combos) {
      for (const classString of classes(combo)) {
        const { box, text } = splitTextClasses(classString);
        for (const t of `${box} ${text}`.split(/\s+/).filter(Boolean))
          tokens.add(t);
      }
    }
    out[name] = { combinations: combos.length, classes: [...tokens].sort() };
  }
  return out;
};
