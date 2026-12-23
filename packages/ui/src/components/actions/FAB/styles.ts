import { tv, type VariantProps } from "../../../lib/tv";

/**
 * The class recipe behind `FAB`, callable on its own to style an element this
 * package does not own.
 *
 * @remarks
 * ### Why it lives outside `FAB.tsx`
 *
 * `FAB.tsx` carries `"use client"`, which marks everything its module exports
 * as client-only. Kept here, the recipe stays callable from a server
 * component. See `buttonStyle` for the full note.
 *
 * ### Why there are two slots
 *
 * `root` places the FAB (`position`, `placement`, `hideFrom`) and `button`
 * draws it. In action and toggle mode both go on the one `<button>`. In menu
 * mode `root` goes on the `DropdownMenu` wrapper, so the menu popup is
 * positioned against the FAB, and `button` goes on the menu's trigger.
 *
 * ### Why the inset is a custom property
 *
 * A fixed FAB sits 16px (`--space-4`) from the viewport edges and an absolute
 * one 12px (`--space-3`) inside its parent. `position` sets `--fab-inset` and
 * `placement` reads it, so the two variants need no compound for each pair.
 * Both follow density.
 *
 * @example
 * ```tsx
 * const slots = fabStyles({ position: "absolute", placement: "top-end" });
 * <button className={cn(slots.root(), slots.button())}>…</button>
 * ```
 *
 * @see packages/ui/src/components/actions/FAB/FABSpec.yaml
 *
 * @public
 */
const fabStyles = tv({
  slots: {
    root: "",
    button: [
      "box-border inline-flex shrink-0 items-center justify-center gap-(--space-2)",
      "m-0 appearance-none border border-solid [font-family:inherit]",
      // The pill radius: a circle when square, a stadium when extended.
      "rounded-circle whitespace-nowrap",
      "cursor-pointer select-none",
      /*
       * The shadow lifts the FAB off whatever it floats over. It is decoration:
       * forced-colors mode removes it, and the fill and border identify the
       * control.
       */
      "shadow-overlay",
      "transition-[color,background-color,border-color,outline-color,box-shadow] motion-reduce:transition-none",
      // The shared focus indicator (2.4.7, 2.4.13). An outline survives
      // forced-colors mode; a ring would not.
      "outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus",
      /*
       * Contrast drops below 4.5:1 here, which 1.4.3 permits for disabled
       * controls. The native attribute takes it out of the tab order.
       */
      "disabled:cursor-not-allowed disabled:opacity-60",
      /*
       * A toggle with no `pressedIcon` fills its icon while pressed, so the
       * state is a change of shape (outline to solid), not of colour alone
       * (1.4.1). Keyed off the attribute, like `Chip`.
       */
      "aria-pressed:[&_svg]:fill-current",
    ],
  },

  variants: {
    intent: {
      /*
       * `--accent-foreground` on `--accent`: 9.32 / 10.19:1 light / dark, and
       * 16.21 / 15.21:1 on `--accent-hover`. The fill against the page's
       * surfaces is 6.19–9.45 / 7.60–10.30:1, which clears 1.4.11. The
       * transparent border becomes a visible edge in forced-colors mode.
       */
      primary: {
        button:
          "border-transparent bg-accent text-accent-foreground hover:bg-accent-hover",
      },
      /*
       * `--foreground` on `--surface-overlay`: 20.31 / 13.46:1, and 18.95 /
       * 17.21:1 on the `--surface-base` hover. The `--border-strong` edge is
       * 4.16–6.36 / 3.78–5.12:1 against the surfaces (1.4.11) and 6.36 /
       * 3.78:1 against its own fill, which keeps an edge over a photo.
       */
      secondary: {
        button:
          "border-border-strong bg-surface-overlay text-foreground hover:bg-surface-base",
      },
    },

    /*
     * 40 / 48px, from `--control-height-*`, which density does not change.
     * Both clear 2.5.8; only `lg` clears the 44px target in 2.5.5. `min-*` so
     * text-spacing overrides grow an extended FAB instead of clipping it.
     */
    size: {
      md: {
        button:
          "min-h-(--control-height-md) min-w-(--control-height-md) text-label-md",
      },
      lg: {
        button:
          "min-h-(--control-height-lg) min-w-(--control-height-lg) text-label-lg",
      },
    },

    // The label beside the icon. Inline padding only; the height stays the
    // size's. Padding per size is in the compound variants.
    extended: {
      true: {},
      false: { button: "p-0" },
    },

    position: {
      fixed: { root: "fixed z-40 [--fab-inset:var(--space-4)]" },
      absolute: { root: "absolute z-10 [--fab-inset:var(--space-3)]" },
    },

    // Logical sides, so `end` is the right in a left-to-right page and the
    // left in a right-to-left one.
    placement: {
      "bottom-end": { root: "end-(--fab-inset) bottom-(--fab-inset)" },
      "bottom-start": { root: "start-(--fab-inset) bottom-(--fab-inset)" },
      "top-end": { root: "end-(--fab-inset) top-(--fab-inset)" },
      "top-start": { root: "start-(--fab-inset) top-(--fab-inset)" },
    },

    /*
     * Hides the FAB at and above a breakpoint. `display: none`, so a hidden
     * FAB also leaves the tab order and the accessibility tree. Written out
     * per breakpoint because Tailwind cannot see a built class name.
     */
    hideFrom: {
      sm: { root: "sm:hidden" },
      md: { root: "md:hidden" },
      lg: { root: "lg:hidden" },
      xl: { root: "xl:hidden" },
    },
  },

  compoundVariants: [
    {
      extended: true,
      size: "md",
      class: { button: "py-0 ps-(--space-3) pe-(--space-4)" },
    },
    {
      extended: true,
      size: "lg",
      class: { button: "py-0 ps-(--space-4) pe-(--space-5)" },
    },
  ],

  defaultVariants: {
    intent: "primary",
    size: "lg",
    extended: false,
    position: "fixed",
    placement: "bottom-end",
  },
});

/**
 * The variant props of {@link fabStyles}: `intent`, `size`, `extended`,
 * `position`, `placement` and `hideFrom`.
 *
 * @remarks
 * `IFABBaseProps` extends this and redeclares each variant with a description.
 * Add a variant to `fabStyles` and redeclare it in `types.ts`.
 *
 * @public
 */
type FABVariants = VariantProps<typeof fabStyles>;

export { fabStyles };
export type { FABVariants };
