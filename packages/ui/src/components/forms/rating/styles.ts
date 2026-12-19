import { tv, type VariantProps } from "../../../lib/tv";

/** The package-wide focus indicator. */
const FOCUS_RING =
  "outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus";

/**
 * The class recipe behind `Rating`: the fieldset frame, the star targets and
 * the thumbs buttons.
 *
 * @remarks
 * ### Why it lives outside `Rating.tsx`
 *
 * `"use client"` marks every export of a module client-only. Kept here, the
 * recipe stays callable from a server component. See `buttonStyle` in
 * `actions/Button/styles.ts`.
 *
 * ### Why a filled star is a shape change, not only a colour
 *
 * An empty star is an outline in `--foreground-muted`; a chosen star is
 * filled solid in `--accent`. The fill shows the value to someone who cannot
 * tell the two colours apart (1.4.1), and both clear 3:1 against every
 * surface (1.4.11). The pressed thumb works the same way.
 *
 * @example
 * ```tsx
 * const slots = ratingStyles({ size: "lg" });
 * <label className={slots.star()}>...</label>
 * ```
 *
 * @see packages/ui/src/components/forms/rating/RatingSpec.yaml
 *
 * @public
 */
const ratingStyles = tv({
  slots: {
    // The same fieldset reset as `RadioGroup`: no preflight in this package.
    root: "m-0 min-w-0 border-0 p-0",
    // 13.30–20.31 / 13.46–18.24:1 on the six surfaces.
    legend: "mb-(--space-2) p-0 text-label-md text-foreground",
    body: "flex min-w-0 flex-col gap-(--space-2)",
    // 6.25–9.55 / 5.67–7.68:1.
    description: "m-0 text-body-sm text-foreground-muted",
    // 6.26–9.56 / 7.04–9.54:1, with `aria-invalid` on each control too.
    error: "m-0 text-body-sm font-medium text-danger",
    // Wraps, so ten stars still fit a 320px column (1.4.10).
    row: "flex max-w-full flex-wrap items-center gap-(--space-1)",

    /*
     * One star: a `<label>` around a visually hidden radio. The label is the
     * target, square at the control height (2.5.8). The radio has focus, so
     * the ring is drawn on the label with `has-[:focus-visible]`.
     */
    star: [
      "relative inline-flex shrink-0 cursor-pointer items-center justify-center",
      "rounded-control",
      "outline-offset-2 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-focus",
      "has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-60",
    ],
    starInput: "sr-only",

    /*
     * Empty: an outline in `--foreground-muted`, 6.25–9.55 / 5.67–7.68:1.
     * Filled: solid `--accent`, 6.19–9.45 / 7.60–10.30:1.
     */
    starIcon: [
      "text-foreground-muted transition-colors motion-reduce:transition-none",
      "data-[filled=true]:fill-current data-[filled=true]:text-accent",
    ],

    /*
     * A thumb: merged over `buttonStyle({ intent: "secondary", iconOnly })`,
     * so it keeps that button's `--border-strong` edge and focus ring. When
     * pressed the edge and the glyph turn `--accent` and the glyph fills, so
     * the state is a shape change as well as a colour.
     */
    thumb: ["aria-pressed:border-accent aria-pressed:text-accent", FOCUS_RING],
    thumbIcon: "data-[filled=true]:fill-current",
  },

  variants: {
    // Square targets at the control heights: 32 / 40 / 48px. All clear 2.5.8;
    // only `lg` clears 2.5.5. The icon is drawn inside with room to spare.
    size: {
      sm: {
        star: "size-(--control-height-sm)",
        starIcon: "size-5",
        thumbIcon: "size-4",
      },
      md: {
        star: "size-(--control-height-md)",
        starIcon: "size-6",
        thumbIcon: "size-5",
      },
      lg: {
        star: "size-(--control-height-lg)",
        starIcon: "size-8",
        thumbIcon: "size-6",
      },
    },

    labelHidden: {
      // Visually gone, still the group's accessible name.
      true: { legend: "sr-only" },
    },

    invalid: {
      true: { starIcon: "text-danger" },
    },
  },

  defaultVariants: {
    size: "md",
  },
});

/**
 * The variant props of {@link ratingStyles}: `size`, `labelHidden` and
 * `invalid`.
 *
 * @remarks
 * `IRatingProps` redeclares `size` and `labelHidden`. `invalid` comes from
 * `error`, so it is not a prop.
 *
 * @example
 * ```ts
 * const variants: RatingVariants = { size: "lg" };
 * ```
 *
 * @public
 */
type RatingVariants = VariantProps<typeof ratingStyles>;

export { ratingStyles };
export type { RatingVariants };
