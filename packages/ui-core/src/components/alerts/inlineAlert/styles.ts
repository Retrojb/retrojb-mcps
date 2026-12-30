/*
 * The shared half of `InlineAlert`'s recipe. The surface, the tone map and the
 * dismiss affordance come from `../tone`; this file owns what is specific to an
 * alert that sits in the flow: the live-region wrapper and the padding scale.
 * The web layer adds the browser-only part of `dismiss`.
 *
 * Padding is the token form, `p-(--space-4)`, so it follows density.
 */
import { tv, type VariantProps } from "../../../lib/tv";
import { ALERT_DISMISS, ALERT_SURFACE, toneVariants } from "../tone";

const inlineAlertStyles = tv({
  slots: {
    /*
     * The live region, and deliberately styleless.
     *
     * This element is always rendered, even with no message in it, and that is the
     * whole reason it is a separate slot from `box`. A screen reader announces
     * changes *inside* a region it was already tracking — insert the region and its
     * content in the same commit and most engines announce nothing. Keeping this
     * wrapper mounted is what makes the announcement work when the message arrives.
     * See the long note in `InlineAlert.tsx`.
     */
    root: "",

    /** The visible alert. Tone supplies the inline-start edge colour. */
    box: [...ALERT_SURFACE, "flex flex-row items-start justify-between"],

    content: "flex min-w-0 flex-col",

    /*
     * The tone, as words.
     *
     * "Note" / "Success" / "Caution" / "Error" is text, so the tone survives greyscale, colour
     * blindness, and a forced-colors mode that discards the bar (WCAG 1.4.1). The
     * colour here is reinforcement and never the signal.
     */
    // Size and weight come from the `title-*` type role in `size`.
    label: "",

    message: "min-w-0",

    dismiss: ALERT_DISMISS,
  },

  variants: {
    tone: toneVariants("box", "label"),

    size: {
      sm: {
        box: "gap-(--space-2) p-(--space-3) text-body-sm",
        content: "gap-(--space-1)",
        label: "text-title-sm",
      },
      md: {
        box: "gap-(--space-3) p-(--space-4) text-body-sm",
        content: "gap-(--space-1)",
        label: "text-title-md",
      },
    },
  },

  defaultVariants: {
    tone: "info",
    size: "md",
  },
});

export { inlineAlertStyles };
export type InlineAlertVariants = VariantProps<typeof inlineAlertStyles>;
