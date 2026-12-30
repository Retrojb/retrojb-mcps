/*
 * The shared half of the two toast recipes: `toastRegionStyles` positions the
 * container that holds the stack, `toastAlertStyles` styles one message. The web
 * layer adds `fixed z-50` to the region and the browser-only part of `dismiss`;
 * the native layer adds `absolute z-50`.
 */
import { tv, type VariantProps } from "../../../lib/tv";
import { ALERT_DISMISS, ALERT_SURFACE, toneVariants } from "../tone";

const toastRegionStyles = tv({
  base: [
    "flex w-full max-w-sm flex-col",
    "gap-(--space-2) p-(--space-4)",

    /*
     * The region spans a corner of the viewport whether or not it holds anything, so
     * it would sit on top of the page and swallow clicks. `pointer-events-none` lets
     * them through; each toast turns them back on for itself.
     */
    "pointer-events-none",
  ],

  variants: {
    /*
     * Logical insets (`start`/`end`) rather than left/right, so the stack lands on the
     * same side as the reading direction under `dir="rtl"`.
     *
     * The bottom placements reverse the flex direction so the newest toast — last in
     * the DOM, because appending is the only order that lets a live region announce
     * additions — is the one nearest the edge of the screen.
     */
    placement: {
      "top-start": "top-0 start-0",
      "top-end": "top-0 end-0",
      "bottom-start": "bottom-0 start-0 flex-col-reverse",
      "bottom-end": "bottom-0 end-0 flex-col-reverse",
    },
  },

  defaultVariants: {
    placement: "bottom-end",
  },
});

const toastAlertStyles = tv({
  slots: {
    /*
     * One message.
     *
     * `pointer-events-auto` undoes the region's `pointer-events-none` for the toast
     * itself, so the dismiss button is clickable while the page underneath the rest of
     * the region stays usable.
     *
     * A toast floats over the page, so it takes the overlay surface and the
     * `overlay` shadow, and `ToastAlert` marks it `data-surface="overlay"` so a
     * card inside drops its own shadow. The shadow is depth only: the
     * `--border-strong` edge from `ALERT_SURFACE` is what separates the toast
     * from whatever is behind it, and it is all that is left in forced-colors
     * mode, which removes box-shadows.
     */
    box: [
      ...ALERT_SURFACE,
      "bg-surface-overlay shadow-overlay",
      "pointer-events-auto",
      "flex flex-row items-start justify-between",
      "gap-(--space-3) p-(--space-4) text-body-sm",
    ],

    content: "flex min-w-0 flex-col gap-(--space-1)",

    /*
     * The tone as words, for the same reason as in `InlineAlert`: the bar colour and
     * the label colour both vanish in greyscale and in forced-colors mode, so neither
     * can be the only thing saying which kind of message this is (WCAG 1.4.1).
     */
    label: "text-title-sm",

    message: "min-w-0",

    dismiss: ALERT_DISMISS,
  },

  variants: {
    tone: toneVariants("box", "label"),
  },

  defaultVariants: {
    tone: "info",
  },
});

export { toastAlertStyles, toastRegionStyles };
export type ToastAlertVariants = VariantProps<typeof toastAlertStyles>;
export type ToastRegionVariants = VariantProps<typeof toastRegionStyles>;
