import {
  numberInputStyles as numberInputStylesCore,
  type NumberInputVariants as NumberInputVariantsCore,
} from "@retrojb/ui-core";

import { tv } from "../../../lib/tv";

/**
 * The class recipe behind `NumberInput`: the group that joins the field to its
 * step buttons, and the field and buttons' joining edges.
 *
 * @remarks
 * ### Why it lives outside `NumberInput.tsx`
 *
 * `"use client"` marks every export of a module client-only. Kept here, the
 * recipe stays callable from a server component. See `buttonStyle` in
 * `actions/Button/styles.ts`.
 *
 * ### Why the `control` slot holds so little
 *
 * The field is drawn by `inputStyle().control()`, so its border, fill, focus
 * and invalid states are exactly those of `Input`. `NumberInput.tsx` merges
 * this slot over it through tailwind-merge, so this slot only adds what a
 * stepped number needs: a fixed width, centred tabular digits, and square
 * corners where it meets the buttons. The buttons are `Button`s, and the
 * `increment` and `decrement` slots only square their joining corners.
 *
 * @example
 * ```tsx
 * const slots = numberInputStyles({ layout: "inline", size: "lg" });
 * <div className={slots.group()}>...</div>
 * ```
 *
 * @see packages/ui/src/components/forms/numberInput/NumberInputSpec.yaml
 *
 * @public
 */
const numberInputStyles = tv({
  extend: numberInputStylesCore,
  slots: {
    /*
     * `w-fit` so the group is as wide as the field and does not stretch across
     * the `Field` column. In the stacked layout the buttons are `w-full` of it.
     */
    group: "w-fit",

    /*
     * `relative` and the focus `z-10` lift the field above the buttons it
     * overlaps by a pixel, so the focus outline and the accent border are
     * never painted under a neighbour. `box-border` so the width set by `size`
     * includes the padding, and the field lines up with the 32/40/48px buttons.
     */
    control: ["box-border tabular-nums", "focus-visible:z-10"],
    decrement: "",
  },

  // Every variant is listed, in the core's order, even with no web class. A
  // child's variant keys come first when tv merges, and tailwind-merge keeps
  // the last of two conflicting classes, so another order changes which one
  // survives.
  variants: {
    /*
     * Each button keeps its border. The field overlaps them by one pixel
     * (`-my-px`, `-mx-px`), so two borders meet as one 1px line rather than a
     * doubled 2px one, and only the corners where they join are squared.
     */
    layout: {
      stacked: {},
      inline: {},
    },

    /*
     * Twice the control height wide: room for five or six digits at each
     * size's type role, and the buttons above and below it in the stacked
     * layout are wide enough to read as part of the field. The height and type
     * come from `inputStyle`'s own `size`.
     */
    size: {
      sm: {},
      md: {},
      lg: {},
    },
  },
});

/**
 * The variant props of {@link numberInputStyles}: `layout` and `size`.
 *
 * @remarks
 * `INumberInputProps` extends this and redeclares each variant with a
 * description and its default.
 *
 * @example
 * ```ts
 * const variants: NumberInputVariants = { layout: "inline", size: "sm" };
 * ```
 *
 * @public
 */
type NumberInputVariants = NumberInputVariantsCore;

export { numberInputStyles };
export type { NumberInputVariants };
