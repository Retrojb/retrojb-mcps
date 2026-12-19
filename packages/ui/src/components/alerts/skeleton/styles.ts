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
  slots: {
    /*
     * The loading region. `relative` holds the visually hidden status text.
     * `min-w-0` so a placeholder row in a flex parent can shrink.
     */
    group: "relative flex min-w-0 flex-col gap-(--space-3)",
    /*
     * One placeholder. The base is `--surface-sunken`, the band
     * `--surface-raised-1`: a step off the surfaces it sits on, in both
     * themes. A placeholder is hidden from assistive technology and stands
     * for no content, so it carries no contrast contract (1.4.11 covers
     * graphics needed to understand content; this is not one).
     *
     * Forced-colors mode removes background images, which would leave nothing
     * on screen, so the outline is redrawn there in `CanvasText`.
     *
     * Under reduced motion the animation is dropped and the background is
     * pinned to its middle, a solid sunken fill (2.3.3).
     */
    shape: [
      "box-border block shrink-0",
      "bg-[linear-gradient(135deg,var(--color-surface-sunken)_40%,var(--color-surface-raised-1)_50%,var(--color-surface-sunken)_60%)]",
      "bg-size-[300%_300%] bg-position-[100%_100%]",
      "animate-skeleton-shimmer",
      "motion-reduce:animate-none motion-reduce:bg-none motion-reduce:bg-surface-sunken",
      "forced-colors:border forced-colors:border-solid forced-colors:border-[CanvasText]",
    ],
    /*
     * The stacked lines of a `text` placeholder. The last line is shorter, so
     * the block reads as a paragraph rather than a stack of bars.
     */
    lines: "flex w-full min-w-0 flex-col gap-(--space-2)",
  },

  variants: {
    shape: {
      // A card, an image, a chart. Size it with `className` or `style`.
      rect: { shape: "h-(--space-10) w-full rounded-control" },
      // An `Avatar`. The sizes match its `sm`, `md` and `lg`.
      circle: { shape: "rounded-full" },
      // One line of body text: the height of a `body-md` line, and the full
      // width until the last line.
      text: {
        shape: "h-[1em] w-full rounded-xs text-body-md last:w-3/5",
      },
    },

    // Only `circle` uses it. Kept as a separate variant so `size` reads the
    // same as `Avatar`'s.
    size: {
      sm: {},
      md: {},
      lg: {},
    },
  },

  compoundVariants: [
    { shape: "circle", size: "sm", class: { shape: "size-10" } },
    { shape: "circle", size: "md", class: { shape: "size-14" } },
    { shape: "circle", size: "lg", class: { shape: "size-18" } },
  ],

  defaultVariants: {
    shape: "rect",
    size: "md",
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
