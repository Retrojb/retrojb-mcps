import { tv, type VariantProps } from "../../../lib/tv";

/**
 * The class recipe behind `Score`: the row of stars, the filled layer clipped
 * to the score, and the value and count beside them.
 *
 * @remarks
 * ### Why it lives outside `Score.tsx`
 *
 * `"use client"` marks every export of a module client-only. Kept here, the
 * recipe stays callable from a server component. See `buttonStyle` in
 * `actions/Button/styles.ts`.
 *
 * ### Why there are two rows of stars
 *
 * A partial star is drawn by laying a row of filled stars over a row of
 * empty ones and clipping the filled row to the score's share of the width.
 * `start-0` anchors the clip to the reading-order start, so 4.3 stars fill
 * from the right in a right-to-left page.
 *
 * @example
 * ```tsx
 * const slots = scoreStyles({ size: "sm" });
 * <span className={slots.root()}>...</span>
 * ```
 *
 * @see packages/ui/src/components/content/score/ScoreSpec.yaml
 *
 * @public
 */
const scoreStyles = tv({
  slots: {
    root: "inline-flex flex-wrap items-center gap-x-(--space-2) gap-y-(--space-1)",
    stars: "relative inline-flex shrink-0",
    // Empty stars: outlines in `--foreground-muted`, 6.25–9.55 / 5.67–7.68:1.
    track: "flex text-foreground-muted",
    /*
     * Filled stars: solid `--accent`, 6.19–9.45 / 7.60–10.30:1. Clipped by
     * width, set inline from the score. `overflow-hidden` does the clip and
     * `whitespace-nowrap` stops the row wrapping inside the narrower box.
     */
    fill: "absolute inset-y-0 start-0 flex overflow-hidden whitespace-nowrap text-accent",
    fillIcon: "shrink-0 fill-current",
    trackIcon: "shrink-0",
    // 13.30–20.31 / 13.46–18.24:1. `tabular-nums` so scores line up in a list.
    value: "font-semibold tabular-nums text-foreground",
    // 6.25–9.55 / 5.67–7.68:1.
    count: "text-foreground-muted",
  },

  variants: {
    size: {
      sm: {
        root: "text-body-sm",
        fillIcon: "size-4",
        trackIcon: "size-4",
      },
      md: {
        root: "text-body-md",
        fillIcon: "size-5",
        trackIcon: "size-5",
      },
      lg: {
        root: "text-body-lg",
        fillIcon: "size-6",
        trackIcon: "size-6",
      },
    },
  },

  defaultVariants: {
    size: "md",
  },
});

/**
 * The variant props of {@link scoreStyles}: `size`.
 *
 * @example
 * ```ts
 * const variants: ScoreVariants = { size: "sm" };
 * ```
 *
 * @public
 */
type ScoreVariants = VariantProps<typeof scoreStyles>;

export { scoreStyles };
export type { ScoreVariants };
