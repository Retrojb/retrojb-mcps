import { buttonStyle as buttonCoreStyles } from "@retrojb/ui-core";
import { tv, type VariantProps } from "../../../lib/tv";

/**
 * The class recipe behind `Button`, callable on its own to style an element
 * this package does not own.
 *
 * @remarks
 * ### Why it lives outside `Button.tsx`
 *
 * `Button.tsx` carries `"use client"`, and that directive marks everything its
 * module exports as client-only. Were `buttonStyle` declared there, calling it
 * from a server component to style an element this package does not own would
 * throw "Attempted to call buttonStyle() from the server", and that is the
 * documented use for it. Keeping it here, in a module with no directive, leaves
 * it callable from anywhere while the React layer stays client-side.
 *
 * Other `styles.ts` files in this package point here for the same reason.
 *
 * @example
 * ```tsx
 * <a className={buttonStyle({ intent: "ghost" })} href="/docs">
 *   Docs
 * </a>
 * ```
 *
 * @see packages/ui/src/components/actions/Button/ButtonSpec.yaml
 *
 * @public
 */
const buttonStyle = tv({
  extend: buttonCoreStyles,
  base: [
    // Weight comes from the `label-*` type role in `size`.
    "whitespace-nowrap",
    "cursor-pointer select-none",
    // Colours plus `box-shadow`, so an `elevated` button's lift animates with its
    // fill. `transition-colors` leaves the shadow out.
    "transition-[color,background-color,border-color,outline-color,box-shadow] motion-reduce:transition-none",

    /*
     * One focus indicator for every intent (WCAG 2.4.7). `focus-visible` rather
     * than `focus` so it appears for keyboard and programmatic focus but not on
     * mouse click. 2px plus the offset also clears the minimum area in 2.4.13,
     * and `outline` is used over a `ring` box-shadow because outlines survive
     * forced-colors mode, where box-shadows are dropped entirely.
     */
    "outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus",

    // `cursor-not-allowed` beside the dimming in the core recipe: colour is
    // never the only signal.
    "disabled:cursor-not-allowed",
  ],

  variants: {
    // Every intent's `active:` fill, from the core recipe, is also its `hover:`
    // fill here. Both use the same colour, which keeps every pairing the
    // contrast gate has already measured.
    intent: {
      primary: "hover:bg-accent-hover",
      secondary: "hover:bg-surface-raised-1",
      ghost: "hover:bg-surface-base",
      danger: "hover:opacity-90",
    },

    // The lift on hover; the core recipe has the resting shadow and the press.
    // Forced-colors mode removes the shadow and leaves the border, and `primary`
    // and `danger` have `border-transparent`, which forced-colors mode repaints
    // as a visible edge, so they keep a boundary there too.
    elevated: {
      true: "hover:shadow-control-hover",
    },
  },

  compoundVariants: [
    { elevated: true, intent: "ghost", class: "hover:shadow-none" },
    { elevated: true, class: "disabled:hover:shadow-none" },
  ],
});

/**
 * The variant props of {@link buttonStyle}: `intent`, `size`, `fullWidth`,
 * `elevated` and `iconOnly`.
 *
 * @remarks
 * `IButtonProps` extends this and redeclares each variant with a description,
 * so the values here are the single list. `iconOnly` is the exception: it is
 * the discriminant of the props union, so it is declared there as `true` or
 * `false`. Add a variant to `buttonStyle` and
 * redeclare it in `types.ts`.
 *
 * @public
 */
type ButtonVariants = VariantProps<typeof buttonStyle>;

export { buttonStyle };
export type { ButtonVariants };
