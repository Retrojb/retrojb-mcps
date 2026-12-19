import { tv, type VariantProps } from "../../../lib/tv";

/**
 * The class recipe behind `PresenceIndicator`: the dot and the label beside
 * it.
 *
 * @remarks
 * ### Why it lives outside `PresenceIndicator.tsx`
 *
 * The recipe has no directive, so a server component can call it to style a
 * presence dot this package does not render.
 *
 * ### Why the label is required
 *
 * Green, red and blue at the same lightness are told apart by hue alone,
 * which is what red-green colour blindness removes: `--success`, `--danger`
 * and `--information` measure 1.00:1 against each other in light mode. The
 * label says the state in words, so the dot only reinforces it (1.4.1).
 *
 * @example
 * ```tsx
 * const slots = presenceIndicatorStyles({ status: "online" });
 * <span className={slots.dot()} />
 * ```
 *
 * @see packages/ui/src/components/content/presenceIndicator/PresenceIndicatorSpec.yaml
 *
 * @public
 */
const presenceIndicatorStyles = tv({
  slots: {
    root: "inline-flex items-center gap-(--space-2) text-foreground",
    /*
     * A solid dot. Its colour is the state's, measured against the six
     * surfaces in `status` below. `forced-colors:` keeps a visible dot in
     * that mode, where the background colour would be dropped.
     */
    dot: [
      "inline-block shrink-0 rounded-circle",
      "forced-colors:bg-[CanvasText]",
    ],
    // 13.30–20.31 / 13.46–18.24:1.
    label: "min-w-0",
  },

  variants: {
    /*
     * The dot's colour against the six surfaces, light / dark. All clear the
     * 3:1 a meaningful graphic needs (1.4.11).
     */
    status: {
      /** `--success`: 6.31–9.64 / 7.64–10.35:1 */
      online: { dot: "bg-success" },
      /** `--danger`: 6.26–9.56 / 7.04–9.54:1 */
      offline: { dot: "bg-danger" },
      /** `--information`: 6.34–9.68 / 6.41–8.69:1 */
      viewing: { dot: "bg-information" },
    },

    size: {
      sm: { root: "text-body-sm", dot: "size-2" },
      md: { root: "text-body-md", dot: "size-2.5" },
    },
  },

  defaultVariants: {
    status: "offline",
    size: "md",
  },
});

/**
 * The variant props of {@link presenceIndicatorStyles}: `status` and `size`.
 *
 * @example
 * ```ts
 * const variants: PresenceIndicatorVariants = { status: "viewing" };
 * ```
 *
 * @public
 */
type PresenceIndicatorVariants = VariantProps<typeof presenceIndicatorStyles>;

export { presenceIndicatorStyles };
export type { PresenceIndicatorVariants };
