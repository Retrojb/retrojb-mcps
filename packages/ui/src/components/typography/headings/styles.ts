/*
 * The shared heading recipe. Internal: each named heading extends it with its
 * own default `size` and exports that, so `pageHeadingStyles()` and friends are
 * the public style functions and this one is the single place the base lives.
 *
 * No `"use client"` here or anywhere in `typography/`. None of these components
 * uses a hook, so they render in a server component as-is, and the style
 * functions are callable from one too — see `actions/Button/styles.ts` for
 * why the directive would get in the way of that.
 *
 *
 * SIZE IS NOT LEVEL
 *
 * `size` picks a heading type role; `level` (on the component) picks `<h1>`–
 * `<h6>`. They are independent on purpose. The document outline is what a
 * screen reader user navigates by (1.3.1, 2.4.6), and it must not skip or invert
 * levels just because a design wants an `<h2>` drawn small, or an `<h3>` drawn
 * large.
 */
import { headingStyles as headingCoreStyles } from "@retrojb/ui-core";
import { tv, type VariantProps } from "../../../lib/tv";

/**
 * What a browser adds to the shared heading recipe in `@retrojb/ui-core`.
 *
 * `text-balance` evens out the line lengths of a wrapped heading so a two-line
 * title does not end on one orphaned word. `wrap-break-word` lets a long
 * unbroken word (a product name, a URL) wrap rather than overflow at 320 CSS
 * px, which `display` at 48px would otherwise do (1.4.10).
 *
 * Each named heading extends its own core recipe with this, so a default `size`
 * is written once, in the core.
 */
const HEADING_WEB_CLASSES = "text-balance wrap-break-word";

const headingStyles = tv({
  extend: headingCoreStyles,
  base: HEADING_WEB_CLASSES,
});

export { HEADING_WEB_CLASSES, headingStyles };
export type HeadingVariants = VariantProps<typeof headingStyles>;
