import {
  accordionStyles as accordionCoreStyles,
  type AccordionVariants as AccordionCoreVariants,
} from "@retrojb/ui-core";

import { tv, type VariantProps } from "../../../lib/tv";

/** The package-wide focus indicator. See `actions/Button/styles.ts`. */
const FOCUS_RING =
  "outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus";

/**
 * The class recipe behind `Accordion` and `AccordionItem`, callable on its own
 * to style markup this package does not own.
 *
 * @remarks
 * ### Why it lives outside `Accordion.tsx`
 *
 * `Accordion.tsx` carries `"use client"`, which marks everything that module
 * exports as client-only. Kept here, the recipe stays callable from a server
 * component. See `buttonStyle` for the full note.
 *
 * ### Why the panel hides with the `hidden` attribute
 *
 * A closed panel is `hidden`, not collapsed to zero height, so its links and
 * fields leave the tab order and the accessibility tree. The `[&[hidden]]`
 * rule restates `display: none`, because a caller's `flex` or `grid` class on
 * the panel would otherwise beat the browser's own `[hidden]` rule.
 *
 * @example
 * ```tsx
 * const slots = accordionStyles();
 * <button className={slots.trigger()}>Billing</button>
 * ```
 *
 * @see packages/ui/src/components/containers/accordion/AccordionSpec.yaml
 *
 * @public
 */
const accordionStyles = tv({
  extend: accordionCoreStyles,
  slots: {
    /*
     * The header button's browser half: the reset (no preflight keeps the UA
     * fill, border and font), the cursor, the hover fill, the transition and
     * the focus ring. `--foreground` clears 1.4.3 as noted in the core recipe.
     * The hover fill is decoration.
     */
    trigger: [
      "group/trigger box-border flex",
      "appearance-none border-0 bg-transparent [font-family:inherit]",
      "cursor-pointer text-start",
      "hover:bg-surface-raised-1",
      "transition-colors motion-reduce:transition-none",
      FOCUS_RING,
      "disabled:cursor-not-allowed disabled:hover:bg-transparent",
    ],
    /*
     * The chevron points down when closed and up when open. The turn is
     * dropped under reduced motion (2.3.3).
     */
    chevron: [
      "transition-transform motion-reduce:transition-none",
      "group-aria-expanded/trigger:rotate-180",
    ],
    panel: ["box-border", "[&[hidden]]:hidden"],
    item: "",
  },
  variants: {
    divided: {
      true: { item: "border-solid" },
    },
  },
});

/**
 * The variant props of {@link accordionStyles}: `divided`.
 *
 * @remarks
 * `IAccordionProps` extends this and redeclares the variant with a
 * description. Add a variant to `accordionStyles` and redeclare it in
 * `types.ts`.
 *
 * @public
 */
type AccordionVariants = AccordionCoreVariants &
  VariantProps<typeof accordionStyles>;

export { accordionStyles };
export type { AccordionVariants };
