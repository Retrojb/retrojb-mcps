/*
 * The variant definition, in its own module beside the component rather than
 * inside it — see the note in `actions/Button/styles.ts`.
 *
 * Slots: `root` wraps everything; `header` is the row holding the `label` and
 * the visible `value` readout; `track` is the `role="progressbar"` element and
 * the bordered box that shows the whole range; `indicator` is the fill inside
 * it; `description` is the helper text under the bar.
 *
 *
 * WHY THE TRACK HAS A BORDER (1.4.11)
 *
 * In a determinate bar the reader judges "how far along" by comparing the fill
 * with the space left over, so the track's extent is information, not
 * decoration. It needs an edge that clears 3:1 against what the bar sits on,
 * and its fill cannot provide one: `--surface-base` on `--background` is 1.42 /
 * 1.09:1. So the edge is `--border-strong`: 4.16 / 4.41:1 on `--background`,
 * 5.93 / 4.83:1 on `--surface-base` and 6.36 / 4.50:1 on `--surface-raised-1`.
 * `--border` at 1.75 / 2.02:1 on `--background` would fail.
 *
 * The edge that carries the *value* is where the fill ends and the empty
 * track begins. Every tone's fill clears 3:1 against the `--surface-base` track by a
 * wide margin; the measured ratios are on the `tone` variant below.
 *
 * The fill meets the track border at the ends, and that pairing is low
 * (`--accent` on `--border-strong` is 1.48 / 2.00:1). It carries nothing: the
 * outer extent is read from the border against the page, and the value from
 * the fill against the empty track.
 *
 *
 * TONE IS NOT THE MESSAGE (1.4.1)
 *
 * `tone` recolours the fill and nothing else. "Upload failed" has to be said in
 * the `label`, the `valueText` or the `description` as well. A red bar on its
 * own reads as a green bar in greyscale and as `Highlight` in forced colors.
 *
 *
 * INDETERMINATE, AND REDUCED MOTION (2.3.1, 2.3.3)
 *
 * With no value the indicator is a 40%-wide segment that slides across the
 * track once every 1.8s (`animate-progress-indeterminate`, defined in
 * `styles/theme.css`). It is a smooth translation, not a flash, so 2.3.1 does
 * not come into it: nothing changes luminance in place, let alone three times a
 * second.
 *
 * Under `prefers-reduced-motion: reduce` the animation is switched off and the
 * indicator becomes a still, full-width band of diagonal stripes in the tone
 * colour. It does not move at all, and it still differs from every
 * determinate state: a solid full bar would read as "done", and an empty one
 * as "not started". Stripes are the conventional "working, amount unknown"
 * pattern, and they read that way without motion. The stripes are the tone
 * colour on the `--surface-base` track, so the same ratios apply.
 *
 *
 * RIGHT-TO-LEFT
 *
 * The determinate fill is a block with an `inline-size`, so it starts at the
 * inline start on its own: the left in LTR, the right under `dir="rtl"`. The
 * indeterminate segment is placed with `start-0` and moved with a transform,
 * and transforms are physical. `--retrojb-progress-direction` flips to `-1`
 * under `rtl:` and the keyframes multiply by it, so the segment travels from
 * the inline start to the inline end in both directions.
 *
 *
 * FORCED COLORS
 *
 * Left alone, the browser repaints backgrounds to `Canvas` and the fill
 * disappears. The track and the indicator opt out and paint with system
 * colours: a `CanvasText` edge on a `Canvas` track, and a `Highlight` fill (or
 * `Highlight` stripes, under reduced motion).
 *
 *
 * THICKNESS
 *
 * The track is 8 / 12 / 16px (`sm` / `md` / `lg`), `h-2` to `h-4`, border
 * included (`box-border`). A size, so density does not change it. It is not a control, so
 * 2.5.8 does not apply to it.
 *
 * Slot names, top down: `root`, `header`, `label`, `value`, `track`,
 * `indicator`, `description`.
 */
import { progressBarStyles as progressBarCoreStyles } from "@retrojb/ui-core";
import { tv, type VariantProps } from "../../../lib/tv";

const progressBarStyles = tv({
  extend: progressBarCoreStyles,
  slots: {
    // Named again, with no class, so TypeScript knows them when the variants
    // below give them classes: the child's `slots` type replaces the parent's.
    header: "",
    label: "",
    // `tabular-nums` so the readout does not jitter as the digits change.
    value: "tabular-nums",
    track: [
      "box-border",
      "forced-colors:forced-color-adjust-none",
      "forced-colors:border-[CanvasText] forced-colors:bg-[Canvas]",
    ],
    indicator: [
      "bg-current",
      "forced-colors:forced-color-adjust-none forced-colors:text-[Highlight]",
    ],
  },
  variants: {
    labelHidden: {
      true: { label: "sr-only" },
    },
    indeterminate: {
      false: {
        indicator:
          "transition-[inline-size] duration-300 ease-out motion-reduce:transition-none",
      },
      true: {
        indicator: [
          "[--retrojb-progress-direction:1] rtl:[--retrojb-progress-direction:-1]",
          "animate-progress-indeterminate",
          "motion-reduce:animate-none motion-reduce:w-full motion-reduce:bg-transparent",
          "motion-reduce:bg-[image:repeating-linear-gradient(135deg,currentColor_0_4px,transparent_4px_8px)]",
        ],
      },
    },
  },
  compoundVariants: [
    {
      labelHidden: true,
      showValue: false,
      class: { header: "sr-only" },
    },
  ],
});

export { progressBarStyles };
// Typed from the core recipe: `extend` with only some slots widens the variant
// types to `string`, and the variants are the same.
export type ProgressBarVariants = VariantProps<typeof progressBarCoreStyles>;
