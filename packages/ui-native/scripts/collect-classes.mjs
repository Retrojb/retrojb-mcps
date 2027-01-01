// The distinct classes each shared recipe can emit, over every variant
// combination, after the same text/box split the native components apply.
// Shared by `audit-classes.mjs` (static review) and the Expo app's
// `check-bundle.mjs` (what Metro actually compiled).
//
// The typography recipes come from `@retrojb/ui-core`, plus the native layers in
// `src/components/**/styles.ts` where a component has one.
import {
  ALERT_DISMISS,
  avatarEditorStyles,
  avatarStyles,
  buttonStyle,
  checkboxGroupStyles,
  checkboxStyles,
  comboBoxStyle,
  fieldStyles,
  fileUploadStyles,
  inputStyle,
  numberInputStyles,
  ratingStyles,
  sliderStyles,
  radioGroupStyles,
  radioStyles,
  segmentedControlStyles,
  toggleStyles,
  drawerStyles,
  dynamicContainerStyles,
  modalStyles,
  codeStyles,
  emphasisStyles,
  headingStyles,
  inlineAlertStyles,
  toastAlertStyles,
  paragraphStyles,
  referenceStyles,
  strongStyles,
} from "@retrojb/ui-core";

import { accordionStyles } from "../src/components/containers/accordion/styles.ts";
import { cardStyles } from "../src/components/containers/card/styles.ts";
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
  Accordion: {
    classes: slots(accordionStyles, [
      "root",
      "item",
      "heading",
      "trigger",
      "triggerRow",
      "chevron",
      "panel",
    ]),
    combos: product({ divided: [true, false] }),
  },
  DynamicContainer: {
    // The component adds the row classes once a container is wide enough.
    classes: (combo) => [dynamicContainerStyles(combo), "flex-row flex-wrap"],
    combos: product({
      direction: ["responsive", "vertical", "horizontal"],
      responsiveTo: ["viewport", "container"],
      gap: ["none", "xs", "sm", "md", "lg", "xl"],
      align: ["start", "center", "end", "baseline", "stretch"],
    }),
  },
  Card: {
    classes: slots(cardStyles, [
      "root",
      "layout",
      "main",
      "media",
      "mediaFill",
      "content",
      "header",
      "title",
      "body",
      "footer",
      "raised",
    ]),
    combos: product({
      size: ["sm", "md"],
      orientation: ["vertical", "horizontal"],
      mediaRatio: ["16/9", "4/3", "3/2", "1/1"],
      elevated: [false, true],
      elevation: ["flat", "raised-1", "raised-2"],
      disabled: [false, true],
      interactive: [false, true],
      wide: [false, true],
      pressable: [false, true],
    }),
  },
  Drawer: {
    classes: slots(drawerStyles, ["panel", "title"]),
    combos: product({ side: ["start", "end"], size: ["sm", "md", "lg"] }),
  },
  Modal: {
    classes: slots(modalStyles, ["panel", "title"]),
    combos: product({ size: ["sm", "md", "lg"] }),
  },
  Field: {
    classes: slots(fieldStyles, ["root", "label", "description", "error"]),
    combos: product({ labelHidden: [false, true] }),
  },
  Input: {
    classes: (combo) =>
      slots(inputStyle, [
        "root",
        "label",
        "control",
        "description",
        "error",
        "count",
      ])(combo).concat(["border-accent opacity-60 font-semibold text-danger"]),
    combos: product({
      size: ["sm", "md", "lg"],
      invalid: [false, true],
      multiline: [false, true],
    }),
  },
  Checkbox: {
    classes: (combo) =>
      slots(checkboxStyles, [
        "root",
        "field",
        "box",
        "control",
        "check",
        "dash",
        "label",
        "description",
        "error",
      ])(combo).concat([
        "items-center justify-center bg-accent border-accent opacity-60 text-label-md text-accent-foreground",
      ]),
    combos: product({ invalid: [false, true] }),
  },
  CheckboxGroup: {
    classes: slots(checkboxGroupStyles, [
      "root",
      "legend",
      "body",
      "description",
      "error",
    ]),
    combos: [{}],
  },
  Radio: {
    classes: (combo) =>
      slots(radioStyles, [
        "root",
        "field",
        "box",
        "control",
        "dot",
        "label",
        "description",
        "error",
      ])(combo).concat([
        "items-center justify-center bg-accent border-accent opacity-60 rounded-full bg-accent-foreground",
      ]),
    combos: product({ size: ["sm", "md", "lg"], invalid: [false, true] }),
  },
  RadioGroup: {
    classes: slots(radioGroupStyles, [
      "root",
      "legend",
      "body",
      "description",
      "error",
    ]),
    combos: product({ labelHidden: [false, true] }),
  },
  Toggle: {
    classes: (combo) =>
      slots(toggleStyles, [
        "root",
        "field",
        "cell",
        "control",
        "thumb",
        "label",
        "description",
        "error",
      ])(combo).concat([
        "flex-row items-center justify-center bg-accent border-accent bg-accent-foreground translate-x-4 translate-x-5 text-accent opacity-60",
      ]),
    combos: product({
      size: ["sm", "md"],
      labelPosition: ["start", "end"],
      invalid: [false, true],
    }),
  },
  SegmentedControl: {
    classes: (combo) =>
      slots(segmentedControlStyles, [
        "root",
        "legend",
        "track",
        "segment",
        "control",
        "text",
      ])(combo).concat([
        "items-center justify-center border-accent bg-accent font-semibold text-accent-foreground flex-1 opacity-60",
      ]),
    combos: product({
      size: ["sm", "md", "lg"],
      fullWidth: [false, true],
      labelHidden: [false, true],
    }),
  },
  ComboBox: {
    classes: (combo) =>
      slots(comboBoxStyle, [
        "root",
        "label",
        "anchor",
        "field",
        "control",
        "affordance",
        "listbox",
        "option",
        "mark",
        "note",
        "description",
        "error",
      ])({ ...combo, placement: "bottom" }).concat([
        "relative top-0 border-accent opacity-60 items-center justify-center",
      ]),
    combos: product({
      size: ["sm", "md", "lg"],
      invalid: [false, true],
      labelHidden: [false, true],
    }),
  },
  Avatar: {
    classes: (combo) =>
      slots(avatarStyles, ["root", "image", "initials", "glyph"])(combo).concat(
        [
          "items-center justify-center size-[60%] size-[40%] rounded-full bg-foreground-muted mt-[6%] h-[40%] w-full",
        ],
      ),
    combos: product({
      shape: ["round", "square"],
      size: ["sm", "md", "lg"],
      elevated: [false, true],
    }),
  },
  AvatarEditor: {
    classes: (combo) =>
      slots(avatarEditorStyles, ["root", "trigger", "badge", "error"])(
        combo,
      ).concat(["items-center justify-center text-label-sm text-foreground"]),
    combos: product({ shape: ["round", "square"] }),
  },
  FileUpload: {
    classes: (combo) =>
      slots(fileUploadStyles, [
        "input",
        "dropzone",
        "hint",
        "list",
        "file",
        "fileText",
        "fileName",
        "fileMeta",
        "fileError",
      ])(combo).concat(["items-center opacity-60"]),
    combos: product({ variant: ["button", "dropzone"] }),
  },
  NumberInput: {
    classes: (combo) =>
      slots(numberInputStyles, ["group", "control", "increment", "decrement"])(
        combo,
      ).concat(["border-accent opacity-60"]),
    combos: product({
      layout: ["stacked", "inline"],
      size: ["sm", "md", "lg"],
    }),
  },
  Rating: {
    classes: (combo) =>
      slots(ratingStyles, [
        "root",
        "legend",
        "body",
        "description",
        "error",
        "row",
        "star",
        "starIcon",
        "thumb",
        "thumbIcon",
      ])(combo).concat([
        "items-center justify-center opacity-60 text-accent text-foreground aspect-square px-0 border-accent",
      ]),
    combos: product({
      size: ["sm", "md", "lg"],
      invalid: [false, true],
      labelHidden: [false, true],
    }),
  },
  Slider: {
    classes: (combo) =>
      slots(sliderStyles, [
        "root",
        "header",
        "label",
        "value",
        "description",
        "error",
        "control",
        "rail",
        "track",
        "fill",
        "thumb",
      ])(combo).concat(["h-(--control-height-lg) opacity-60 tabular-nums"]),
    combos: product({ invalid: [false, true], labelHidden: [false, true] }),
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
