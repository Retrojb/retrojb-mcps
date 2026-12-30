/*
 * The shared half of `Reference`'s recipe. Slotted: the `<figure>` root, the
 * quotation, and the attribution with its work title. The web layer adds
 * `text-pretty wrap-break-word` to the quote.
 */
import { tv, type VariantProps } from "../../../../lib/tv";

const referenceStyles = tv({
  slots: {
    /*
     * The bar on the inline-start edge marks the quotation visually. It is not
     * the only cue (the `<blockquote>` element carries the structure on the web,
     * 1.3.1), but it is drawn in `border-border-strong`, 4.17 / 4.42:1 on
     * --background, so it is visible rather than a hint: `--border` would be
     * 1.75-2.67:1. `border-s-4` is a logical edge, so it moves to the right in a
     * right-to-left document.
     */
    root: [
      "m-0 min-w-0 flex flex-col gap-(--space-2)",
      "border-s-4 border-border-strong ps-(--space-4)",
    ],
    quote: "m-0 text-foreground",
    attribution: "m-0 text-body-sm text-foreground-muted",
    work: "italic",
  },
  variants: {
    size: {
      lg: { quote: "text-body-lg" },
      md: { quote: "text-body-md" },
    },
  },
  defaultVariants: { size: "md" },
});

export { referenceStyles };
export type ReferenceVariants = VariantProps<typeof referenceStyles>;
