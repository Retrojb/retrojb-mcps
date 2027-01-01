/*
 * The shared half of `Accordion`'s recipe: the classes that mean the same on
 * the web and in React Native. `packages/ui` adds what only a browser
 * understands (the hover fill, the cursor, the transition, the focus ring, the
 * chevron turn and the `[hidden]` rule); `packages/ui-native` uses it as it is
 * and lays the header row out in a `View` inside the `Pressable`.
 *
 */
import { tv, type VariantProps } from "../../../lib/tv";

const accordionStyles = tv({
  slots: {
    root: "flex min-w-0 flex-col",
    item: "min-w-0",
    heading: "m-0 text-label-lg",
    /*
     * The header. 48px tall (`--control-height-lg`) and the full width, so it
     * clears 2.5.8 and the 44px of 2.5.5. `min-h`, so a 1.4.12 text-spacing
     * override grows it. `--foreground` measures 13.30-20.31:1 light and
     * 13.46-18.24:1 dark across the six surfaces (1.4.3).
     */
    trigger: [
      "w-full min-h-(--control-height-lg) items-center justify-between",
      "gap-(--space-3) px-(--space-4) py-(--space-2)",
      "m-0 rounded-control text-label-lg text-foreground",
      "disabled:opacity-60",
    ],
    /*
     * The visible state cue beside `aria-expanded`, so it has to clear 3:1
     * (1.4.11): `--foreground-muted` measures 6.25-9.55:1 light and
     * 5.67-7.68:1 dark. The web turns it; the native layer swaps the glyph.
     */
    chevron: "shrink-0 text-foreground-muted",
    panel:
      "min-w-0 px-(--space-4) pt-(--space-1) pb-(--space-4) text-body-md text-foreground",
  },

  variants: {
    /*
     * A line under each item. It separates the items and identifies nothing,
     * so it is the decorative `--border` and 1.4.11 does not apply to it.
     */
    divided: {
      true: { item: "border-b border-border" },
      false: {},
    },
  },

  defaultVariants: {
    divided: true,
  },
});

type AccordionVariants = VariantProps<typeof accordionStyles>;

export { accordionStyles };
export type { AccordionVariants };
