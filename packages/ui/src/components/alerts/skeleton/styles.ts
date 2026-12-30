import { skeletonStyles as skeletonCoreStyles } from "@retrojb/ui-core";
import { tv, type VariantProps } from "../../../lib/tv";

/**
 * The class recipe behind `Skeleton` and `SkeletonGroup`, callable on its own
 * to draw a placeholder on markup this package does not own.
 *
 * @remarks
 * ### Why it lives outside `Skeleton.tsx`
 *
 * `Skeleton.tsx` carries `"use client"`, which marks everything that module
 * exports as client-only. Kept here, the recipe stays callable from a server
 * component, which is where most loading states are rendered. See
 * `buttonStyle` for the full note.
 *
 * ### Why the sheen is a moving background
 *
 * The fill is a 135deg gradient three times the element's size, with a lighter
 * band in the middle. `animate-skeleton-shimmer` moves the background from its
 * bottom-right corner to its top-left one, which carries the band across the
 * placeholder from the top left to the bottom right. Only `background-position`
 * changes, so nothing is laid out again on each frame.
 *
 * @example
 * ```tsx
 * <div aria-hidden="true" className={skeletonStyles({ shape: "circle", size: "md" }).shape()} />
 * ```
 *
 * @see packages/ui/src/components/alerts/skeleton/SkeletonSpec.yaml
 *
 * @public
 */
const skeletonStyles = tv({
  extend: skeletonCoreStyles,
  slots: {
    /*
     * One placeholder. The base is `--surface-sunken`, the band
     * `--surface-raised-1`: a step off the surfaces it sits on, in both themes.
     *
     * Forced-colors mode removes background images, which would leave nothing
     * on screen, so the outline is redrawn there in `CanvasText`.
     *
     * Under reduced motion the animation is dropped and the background is
     * pinned to its middle, a solid sunken fill (2.3.3).
     */
    shape: [
      "box-border block",
      "bg-[linear-gradient(135deg,var(--color-surface-sunken)_40%,var(--color-surface-raised-1)_50%,var(--color-surface-sunken)_60%)]",
      "bg-size-[300%_300%] bg-position-[100%_100%]",
      "animate-skeleton-shimmer",
      "motion-reduce:animate-none motion-reduce:bg-none motion-reduce:bg-surface-sunken",
      "forced-colors:border forced-colors:border-solid forced-colors:border-[CanvasText]",
    ],
  },

  variants: {
    shape: {
      // One line of body text: the height of a `body-md` line, and the full
      // width until the last line.
      text: { shape: "h-[1em] text-body-md last:w-3/5" },
    },
  },
});

/**
 * The variant props of {@link skeletonStyles}: `shape` and `size`.
 *
 * @remarks
 * `ISkeletonProps` extends this and redeclares each variant with a
 * description. Add a variant to `skeletonStyles` and redeclare it in
 * `types.ts`.
 *
 * @public
 */
type SkeletonVariants = VariantProps<typeof skeletonStyles>;

export { skeletonStyles };
export type { SkeletonVariants };
