/*
 * The shared half of `Banner`'s recipe: the bar, its tone edge, the heading row,
 * the body and the dismiss slot. The web layer adds the parts that depend on a
 * browser: the `md` breakpoint collapse, `sticky`, the focus ring and the
 * chevron's rotation. The native Banner is collapsed the way the web is below
 * `md`, because it is always on a phone.
 *
 * The bar is full width, `--surface-base`, with a 4px tone edge along the bottom,
 * the side that faces the page. The fill is 1.42 / 1.09:1 against `--background`,
 * so the edge carries the bar's boundary (1.4.11); every tone colour clears 3:1
 * against it. The icon and the tone word say the tone too, so the edge colour is
 * never the only cue (1.4.1).
 */
import { tv, type VariantProps } from "../../../lib/tv";

const bannerStyles = tv({
  slots: {
    root: "w-full border-0 border-b-4 bg-surface-base text-foreground",
    row: "flex flex-row items-start gap-(--space-3) px-(--space-4) py-(--space-3)",
    icon: "mt-(--space-1) shrink-0",
    content: "flex min-w-0 flex-1 flex-col gap-(--space-1)",
    heading: "m-0 text-label-lg text-foreground",
    // The disclosure button: 48px tall, so it clears 2.5.8 and 2.5.5.
    toggle:
      "min-h-(--control-height-lg) items-center justify-between gap-(--space-3) rounded-control text-label-lg text-foreground",
    // `--foreground-muted`, 6.25-9.55 / 5.67-7.68:1 (1.4.11).
    chevron: "shrink-0 text-foreground-muted",
    body: "m-0 text-body-md text-foreground",
    // `Button` draws it; this only keeps it in the top row.
    dismiss: "-my-(--space-1) shrink-0",
  },

  variants: {
    // The bottom edge, measured against `--surface-base`, light / dark.
    tone: {
      /** 8.82 / 9.72:1 */
      info: { root: "border-b-accent" },
      /** 8.99 / 9.77:1 */
      success: { root: "border-b-success" },
      /** 9.97 / 9.88:1 */
      caution: { root: "border-b-caution" },
      /** 8.91 / 9.00:1 */
      danger: { root: "border-b-danger" },
    },

    // Pinned to the top of the viewport on the web; the screen decides on a phone.
    sticky: {
      true: {},
      false: {},
    },
  },

  defaultVariants: {
    tone: "info",
    sticky: true,
  },
});

export { bannerStyles };
export type BannerVariants = VariantProps<typeof bannerStyles>;
