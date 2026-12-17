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
  slots: {
    root: "flex min-w-0 flex-col",
    item: "min-w-0",
    // The heading reset: no preflight, so the UA margin and size would show.
    // The type comes from the trigger inside it.
    heading: "m-0 text-label-lg",
    /*
     * The header button. 48px tall (`--control-height-lg`) and the full width,
     * so it clears 2.5.8 and the 44px of 2.5.5. `min-h`, so a 1.4.12
     * text-spacing override grows it. `--foreground` measures 13.30–20.31:1
     * light and 13.46–18.24:1 dark across the six surfaces (1.4.3). The hover
     * fill is decoration.
     */
    trigger: [
      "group/trigger box-border flex w-full min-h-(--control-height-lg) items-center justify-between",
      "gap-(--space-3) px-(--space-4) py-(--space-2)",
      "m-0 appearance-none border-0 bg-transparent [font-family:inherit]",
      "cursor-pointer rounded-control text-start text-label-lg text-foreground",
      "hover:bg-surface-raised-1",
      "transition-colors motion-reduce:transition-none",
      FOCUS_RING,
      "disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-transparent",
    ],
    /*
     * The chevron points down when closed and up when open. It is the visible
     * state cue beside `aria-expanded`, so it has to clear 3:1 (1.4.11):
     * `--foreground-muted` measures 6.25–9.55:1 light and 5.67–7.68:1 dark.
     * The turn is dropped under reduced motion (2.3.3).
     */
    chevron: [
      "shrink-0 text-foreground-muted",
      "transition-transform motion-reduce:transition-none",
      "group-aria-expanded/trigger:rotate-180",
    ],
    panel: [
      "box-border min-w-0 px-(--space-4) pt-(--space-1) pb-(--space-4)",
      "text-body-md text-foreground",
      "[&[hidden]]:hidden",
    ],
  },

  variants: {
    /*
     * A line under each item. It separates the items and identifies nothing,
     * so it is the decorative `--border` and 1.4.11 does not apply to it.
     */
    divided: {
      true: { item: "border-0 border-b border-solid border-border" },
      false: {},
    },
  },

  defaultVariants: {
    divided: true,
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
type AccordionVariants = VariantProps<typeof accordionStyles>;

export { accordionStyles };
export type { AccordionVariants };
