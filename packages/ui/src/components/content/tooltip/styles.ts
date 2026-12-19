import { tv, type VariantProps } from "../../../lib/tv";

/**
 * The class recipe behind `Tooltip`: the wrapper around the trigger, the
 * bubble, its nubbin, and the tone icon and word.
 *
 * @remarks
 * ### Why it lives outside `Tooltip.tsx`
 *
 * `"use client"` marks every export of a module client-only. Kept here, the
 * recipe stays callable from a server component. See `buttonStyle` in
 * `actions/Button/styles.ts`.
 *
 * ### Why the nubbin is a rotated square
 *
 * A square turned 45 degrees, with the bubble's fill and a border on its two
 * outward edges, continues the bubble's edge into the point. It covers the
 * bubble's own border where they overlap, so the two read as one shape. A CSS
 * triangle made from borders cannot carry an outline of its own, and forced
 * colors mode would draw it as a solid block.
 *
 * `side` is the side of the trigger the bubble actually sits on, after any
 * flip, so it is set by `Tooltip.tsx` from its measurement rather than taken
 * from `placement` directly.
 *
 * @example
 * ```tsx
 * const slots = tooltipStyles({ tone: "caution", side: "bottom" });
 * <span role="tooltip" className={slots.bubble()}>...</span>
 * ```
 *
 * @see packages/ui/src/components/content/tooltip/TooltipSpec.yaml
 *
 * @public
 */
const tooltipStyles = tv({
  slots: {
    // Hugs the trigger, so its box is the one the bubble is placed against.
    root: "inline-flex",

    /*
     * The bubble, shown with the popover API in the top layer. The UA styles
     * for `[popover]` centre it in the viewport with `inset: 0; margin: auto`,
     * clip it with `overflow: auto` and give it padding and a canvas fill;
     * every one of those is reset here. `overflow-visible` lets the nubbin
     * stand outside it. `Tooltip.tsx` sets `left` and `top`.
     *
     * Text is `--foreground` on `--surface-overlay`, 20.31 / 13.46:1 light /
     * dark (1.4.3). The fill is 1.00–1.52 / 1.00–1.35:1 against the page
     * surfaces, so the edge has to carry the shape (1.4.11): see `tone`.
     *
     * `max-w` keeps it inside a 320px viewport with the 8px margin either
     * side the placement keeps (1.4.10). `box-border` so that width includes
     * the padding. It takes pointer events, so the user can move the pointer
     * onto it (1.4.13).
     *
     * `[&:not(:popover-open)]:hidden` restates the browser's own rule for a
     * closed popover. Without it the `flex` here beats that rule, and a
     * closed bubble is painted in the corner of the viewport.
     */
    bubble: [
      "fixed inset-auto m-0 overflow-visible box-border",
      "max-w-[min(20rem,calc(100vw-1rem))] w-max",
      "flex items-start gap-(--space-2) [&:not(:popover-open)]:hidden",
      "rounded-control border border-solid",
      "bg-surface-overlay px-(--space-3) py-(--space-2) shadow-overlay",
      "text-body-sm text-foreground text-start",
    ],

    /*
     * 8px square, centred on the bubble's outer edge, so about 5.7px of the
     * point stands out. `--tooltip-nubbin` is the distance along the edge to
     * the trigger's centre, set by `Tooltip.tsx` so the point stays on the
     * trigger when the bubble is shifted to stay on screen.
     */
    nubbin: [
      "pointer-events-none absolute box-border size-2 rotate-45",
      "border-0 border-solid bg-surface-overlay",
    ],

    // Decorative: the tone word below is what is announced.
    icon: "mt-px shrink-0",

    // Visually hidden. The tone in words, at the start of the description.
    toneLabel: "sr-only",

    content: "min-w-0",
  },

  variants: {
    /*
     * The edge and nubbin colour, measured against `--surface-overlay`, the
     * bubble's fill, light / dark. All clear 3:1 (1.4.11). Against the page
     * surfaces around the bubble they are lower in light mode and are listed
     * in the accessibility page: the lowest is `--border-strong` at 3.78:1.
     *
     * A toned bubble also shows an icon and starts with a hidden tone word, so
     * the edge colour is never the only carrier of the meaning (1.4.1).
     */
    tone: {
      /** 6.36 / 3.78:1 */
      neutral: {
        bubble: "border-border-strong",
        nubbin: "border-border-strong",
      },
      /** 9.45 / 7.60:1 */
      info: { bubble: "border-accent", nubbin: "border-accent" },
      /** 9.64 / 7.64:1 */
      success: { bubble: "border-success", nubbin: "border-success" },
      /** 10.69 / 7.73:1 */
      caution: { bubble: "border-caution", nubbin: "border-caution" },
      /** 9.56 / 7.04:1 */
      danger: { bubble: "border-danger", nubbin: "border-danger" },
    },

    /*
     * The side of the trigger the bubble is on. The nubbin is on the bubble's
     * opposite edge and points back at the trigger. Physical sides, because
     * the 45 degree rotation is physical: `start` and `end` are resolved
     * against the writing direction before they get here.
     *
     * Each corner the nubbin points with is bordered on its two edges: the
     * bottom-right corner points down, top-left up, bottom-left left and
     * top-right right. `-5px` puts the square's centre on the bubble's outer
     * edge (half of 8px, plus the 1px border).
     */
    side: {
      top: {
        nubbin:
          "-bottom-[5px] left-(--tooltip-nubbin) -translate-x-1/2 border-b border-r",
      },
      bottom: {
        nubbin:
          "-top-[5px] left-(--tooltip-nubbin) -translate-x-1/2 border-t border-l",
      },
      left: {
        nubbin:
          "-right-[5px] top-(--tooltip-nubbin) -translate-y-1/2 border-t border-r",
      },
      right: {
        nubbin:
          "-left-[5px] top-(--tooltip-nubbin) -translate-y-1/2 border-b border-l",
      },
    },
  },

  defaultVariants: {
    tone: "neutral",
    side: "top",
  },
});

/**
 * The variant props of {@link tooltipStyles}: `tone` and `side`.
 *
 * @remarks
 * `ITooltipProps` redeclares `tone`. `side` is computed from `placement` and
 * the room in the viewport, so it is not a prop.
 *
 * @example
 * ```ts
 * const variants: TooltipVariants = { tone: "danger", side: "bottom" };
 * ```
 *
 * @public
 */
type TooltipVariants = VariantProps<typeof tooltipStyles>;

export { tooltipStyles };
export type { TooltipVariants };
