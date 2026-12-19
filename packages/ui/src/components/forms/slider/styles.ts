import { tv, type VariantProps } from "../../../lib/tv";

/**
 * The class recipe behind `Slider`: the label row, the track, the filled part
 * and the thumbs.
 *
 * @remarks
 * ### Why it lives outside `Slider.tsx`
 *
 * `"use client"` marks every export of a module client-only. Kept here, the
 * recipe stays callable from a server component. See `buttonStyle` in
 * `actions/Button/styles.ts`.
 *
 * ### Why the thumb carries the value, not the fill
 *
 * The filled part is `--accent` and the rest of the track `--border-strong`;
 * against each other they measure only 1.48 / 2.00:1. Each clears 3:1 against
 * the page, and the thumb's position is what shows the value, so 1.4.11 is
 * met by the thumb and the track, not by the fill's colour.
 *
 * @example
 * ```tsx
 * const slots = sliderStyles();
 * <div className={slots.track()}>...</div>
 * ```
 *
 * @see packages/ui/src/components/forms/slider/SliderSpec.yaml
 *
 * @public
 */
const sliderStyles = tv({
  slots: {
    root: "flex min-w-0 flex-col gap-(--space-2)",
    header: "flex items-baseline justify-between gap-(--space-3)",
    // 13.30–20.31 / 13.46–18.24:1.
    label: "text-label-md text-foreground",
    // The readout. `tabular-nums` so it does not jitter while dragging.
    value: "text-label-md tabular-nums text-foreground",
    description: "m-0 text-body-sm text-foreground-muted",
    error: "m-0 text-body-sm font-medium text-danger",

    /*
     * The hit area: 24px tall (2.5.8) around a 4px visual track, so a press
     * anywhere near the line moves a thumb there. `touch-none` hands touch
     * drags to the slider instead of scrolling the page. The inline padding
     * is half a thumb, so a thumb at either end stays inside the box.
     */
    control: [
      "relative box-border flex h-(--control-height-xs) w-full cursor-pointer items-center",
      "touch-none select-none px-3",
      "data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-60",
    ],
    rail: "relative h-1 w-full",
    // 4.16–6.36 / 3.78–5.12:1 against the six surfaces.
    track: "absolute inset-0 rounded-circle bg-border-strong",
    // 6.19–9.45 / 7.60–10.30:1.
    fill: "absolute inset-y-0 rounded-circle bg-accent",

    /*
     * A 24px thumb (2.5.8): `--surface-raised-1` with a 2px `--accent` edge,
     * 6.19–9.45 / 7.60–10.30:1 (1.4.11), and the shared focus outline. The
     * shadow is decoration.
     */
    thumb: [
      "absolute top-1/2 box-border size-6 -translate-x-1/2 -translate-y-1/2 rtl:translate-x-1/2",
      "rounded-circle border-2 border-solid border-accent bg-surface-raised-1 shadow-control",
      "cursor-grab active:cursor-grabbing",
      "transition-shadow motion-reduce:transition-none hover:shadow-control-hover",
      "outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus",
      "aria-disabled:cursor-not-allowed",
    ],
    thumbLabel: "sr-only",
  },

  variants: {
    labelHidden: {
      true: { label: "sr-only" },
    },
    invalid: {
      true: { thumb: "border-danger" },
    },
  },
});

/**
 * The variant props of {@link sliderStyles}: `labelHidden` and `invalid`.
 *
 * @example
 * ```ts
 * const variants: SliderVariants = { labelHidden: true };
 * ```
 *
 * @public
 */
type SliderVariants = VariantProps<typeof sliderStyles>;

export { sliderStyles };
export type { SliderVariants };
