import { tv, type VariantProps } from "../../../lib/tv";

/** The package-wide focus indicator, drawn inward: the bar is full width. */
const FOCUS_RING =
  "-outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus";

/**
 * The class recipe behind `Banner`: the full-width bar, its tone edge, the
 * heading that becomes a disclosure button below `md`, the body, and the
 * dismiss button.
 *
 * @remarks
 * ### Why it lives outside `Banner.tsx`
 *
 * `"use client"` marks every export of a module client-only. Kept here, the
 * recipe stays callable from a server component. See `buttonStyle` in
 * `actions/Button/styles.ts`.
 *
 * ### Why the collapse is CSS, not a media query in JavaScript
 *
 * The heading is rendered twice: as a disclosure button shown below `md`
 * (`md:hidden`) and as plain text shown from `md` (`max-md:hidden`). Only one
 * is ever displayed, so assistive technology reads one. The body is hidden
 * below `md` until the button opens it, and always shown from `md`. The
 * server render and the first client render are the same at every width.
 *
 * @example
 * ```tsx
 * const slots = bannerStyles({ tone: "caution" });
 * <section className={slots.root()}>...</section>
 * ```
 *
 * @see packages/ui/src/components/alerts/banner/BannerSpec.yaml
 *
 * @public
 */
const bannerStyles = tv({
  slots: {
    /*
     * The bar. Full width, the overlay-free `--surface-base` fill, and a 4px
     * tone edge along the bottom, the side that faces the page. The fill is
     * 1.42 / 1.09:1 against `--background`, so the edge carries the bar's
     * boundary (1.4.11); every tone colour clears 3:1 against it.
     *
     * `box-border` so `w-full` includes the padding.
     */
    root: [
      "box-border w-full",
      "border-0 border-b-4 border-solid",
      "bg-surface-base text-foreground",
    ],

    row: "flex items-start gap-(--space-3) px-(--space-4) py-(--space-3)",
    icon: "mt-(--space-1) shrink-0",
    content: "flex min-w-0 flex-1 flex-col gap-(--space-1)",

    heading: "m-0 text-label-lg text-foreground",

    /*
     * The disclosure button, below `md` only. 48px tall and the full width of
     * the text column, so it clears 2.5.8 and 2.5.5; `min-h` lets 1.4.12
     * text spacing grow it. Pulled out by its own padding so the text lines
     * up with the body, which keeps its column. Pulled out sideways only, so
     * the gap above the body stays.
     */
    toggle: [
      // The reset first: tailwind-merge keeps the last margin class, so the
      // negative margins below have to come after `m-0`.
      "m-0 appearance-none border-0 bg-transparent [font-family:inherit]",
      "group/toggle box-border flex w-[calc(100%+var(--space-2)*2)] min-h-(--control-height-lg)",
      "-mx-(--space-2) items-center justify-between gap-(--space-3) px-(--space-2)",
      "cursor-pointer rounded-control text-start text-label-lg text-foreground",
      "hover:bg-surface-raised-1 transition-colors motion-reduce:transition-none",
      FOCUS_RING,
      "md:hidden",
    ],
    // The heading as plain text, from `md` up.
    title: "max-md:hidden",

    /*
     * Points down when closed, up when open: the visible state beside
     * `aria-expanded`. `--foreground-muted`, 6.25–9.55 / 5.67–7.68:1 (1.4.11).
     */
    chevron: [
      "shrink-0 text-foreground-muted",
      "transition-transform motion-reduce:transition-none",
      "group-aria-expanded/toggle:rotate-180",
    ],

    // Hidden below `md` until opened; always shown from `md`.
    body: [
      "m-0 text-body-md text-foreground",
      "max-md:data-[open=false]:hidden",
    ],

    toneLabel: "sr-only",

    // `Button` draws it; this only keeps it in the top row.
    dismiss: "-my-(--space-1) shrink-0",
  },

  variants: {
    /*
     * The bottom edge, measured against `--surface-base`, light / dark. All
     * clear 3:1. The icon and the hidden tone word say the tone too, so the
     * edge colour is never the only cue (1.4.1).
     */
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

    /*
     * Pinned to the top of the viewport. `z-40`, the package's value for a
     * sticky bar, under the dialogs' `z-50`. `AppHeader` with `sticky` reads
     * `--retrojb-banner-height`, which this component sets while it is open,
     * so the header sits under the banner instead of behind it.
     */
    sticky: {
      true: { root: "sticky top-0 z-40" },
      false: {},
    },
  },

  defaultVariants: {
    tone: "info",
    sticky: true,
  },
});

/**
 * The variant props of {@link bannerStyles}: `tone` and `sticky`.
 *
 * @example
 * ```ts
 * const variants: BannerVariants = { tone: "danger", sticky: false };
 * ```
 *
 * @public
 */
type BannerVariants = VariantProps<typeof bannerStyles>;

export { bannerStyles };
export type { BannerVariants };
