/*
 * The variant definition for `Reference`, in its own module beside the
 * component — see the note in `actions/Button/styles.ts`. No
 * `"use client"`.
 *
 * Slotted: the `<figure>` root, the `<blockquote>`, and the `<figcaption>`
 * attribution with its `<cite>`.
 */
import { referenceStyles as referenceCoreStyles } from "@retrojb/ui-core";
import { tv, type VariantProps } from "../../../../lib/tv";

const referenceStyles = tv({
  extend: referenceCoreStyles,
  slots: {
    // Stops a quotation ending on one short word, and lets a long URL wrap
    // rather than overflow at 320 CSS px (1.4.10).
    quote: "text-pretty wrap-break-word",
  },
});

export { referenceStyles };
export type ReferenceVariants = VariantProps<typeof referenceStyles>;
