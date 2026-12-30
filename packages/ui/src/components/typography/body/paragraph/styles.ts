/*
 * The variant definition, in its own module beside the component, see the
 * note in `actions/Button/styles.ts`. `Paragraph` itself has no
 * `"use client"` either, so both render and run in a server component.
 *
 * The shared classes and the variants live in `@retrojb/ui-core`, where
 * `@retrojb/ui-native` reads them too. This file adds what only a browser
 * understands.
 */
import { paragraphStyles as paragraphCoreStyles } from "@retrojb/ui-core";
import { tv, type VariantProps } from "../../../../lib/tv";

const paragraphStyles = tv({
  extend: paragraphCoreStyles,
  base: [
    /*
     * `text-pretty` stops a paragraph ending on a single short word; unlike
     * `text-balance` it leaves every line but the last few at full width, which
     * is what running text wants. `wrap-break-word` keeps a long URL from
     * overflowing at 320 CSS px (1.4.10).
     */
    "text-pretty wrap-break-word",
  ],
  variants: {
    /*
     * A readable line length. `max-w-prose` is 65ch, in the 45-75 character
     * band that keeps long-form copy comfortable to track, and `ch` is relative
     * to the paragraph's own font, so the measure grows with text zoom rather
     * than squeezing more zoomed text into a fixed width.
     *
     * Off by default: a paragraph inside a card or a table cell already has a
     * narrower container, and a cap there only leaves a ragged gap.
     */
    measure: {
      true: "max-w-prose",
    },
  },
});

export { paragraphStyles };
export type ParagraphVariants = VariantProps<typeof paragraphStyles>;
