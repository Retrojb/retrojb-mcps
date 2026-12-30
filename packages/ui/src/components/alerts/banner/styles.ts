import { bannerStyles as bannerCoreStyles } from "@retrojb/ui-core";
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
  extend: bannerCoreStyles,
  slots: {
    /*
     * `box-border` so `w-full` includes the padding, and `border-solid` because
     * there is no preflight.
     */
    root: "box-border border-solid",

    /*
     * The disclosure button, below `md` only. The full width of the text column;
     * `min-h` lets 1.4.12 text spacing grow it. Pulled out by its own padding so
     * the text lines up with the body, which keeps its column. Pulled out
     * sideways only, so the gap above the body stays.
     */
    toggle: [
      // The reset first: tailwind-merge keeps the last margin class, so the
      // negative margins below have to come after `m-0`.
      "m-0 appearance-none border-0 bg-transparent [font-family:inherit]",
      "group/toggle box-border flex w-[calc(100%+var(--space-2)*2)]",
      "-mx-(--space-2) px-(--space-2)",
      "cursor-pointer text-start",
      "hover:bg-surface-raised-1 transition-colors motion-reduce:transition-none",
      FOCUS_RING,
      "md:hidden",
    ],
    // The heading as plain text, from `md` up.
    title: "max-md:hidden",

    // Points down when closed, up when open: the visible state beside `aria-expanded`.
    chevron: [
      "transition-transform motion-reduce:transition-none",
      "group-aria-expanded/toggle:rotate-180",
    ],

    // Hidden below `md` until opened; always shown from `md`.
    body: "max-md:data-[open=false]:hidden",

    toneLabel: "sr-only",
  },

  variants: {
    /*
     * Pinned to the top of the viewport. `z-40`, the package's value for a
     * sticky bar, under the dialogs' `z-50`. `AppHeader` with `sticky` reads
     * `--retrojb-banner-height`, which this component sets while it is open,
     * so the header sits under the banner instead of behind it.
     */
    sticky: {
      true: { root: "sticky top-0 z-40" },
    },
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
