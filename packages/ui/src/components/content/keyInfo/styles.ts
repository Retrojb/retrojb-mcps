import { tv, type VariantProps } from "../../../lib/tv";

/**
 * The class recipe behind `KeyInfo` and `KeyInfoList`, callable on its own to
 * draw a legend key on markup this package does not own, such as a map
 * library's own legend.
 *
 * @remarks
 * ### Why it lives outside `KeyInfo.tsx`
 *
 * `KeyInfo.tsx` carries `"use client"`, which marks everything that module
 * exports as client-only. Kept here, the recipe stays callable from a server
 * component. See `buttonStyle` for the full note.
 *
 * ### Why `color` uses palette steps
 *
 * Components use semantic tokens, and `tone` does. A map or a chart needs more
 * series than there are tones, so `color` offers palette steps too. Each one
 * listed clears 3:1 as a graphic against all six surface levels in both
 * themes (1.4.11), so any of them is a safe swatch. Steps below 5 do not and
 * are not offered.
 *
 * @example
 * ```tsx
 * const slots = keyInfoStyles({ tone: "success", marker: "dot" });
 * <span className={slots.root()}><span className={slots.marker()} />Open</span>
 * ```
 *
 * @see packages/ui/src/components/content/keyInfo/KeyInfoSpec.yaml
 *
 * @public
 */
const keyInfoStyles = tv({
  slots: {
    list: "m-0 flex list-none gap-x-(--space-4) gap-y-(--space-2) p-0",
    root: [
      "inline-flex min-w-0 items-center gap-(--space-2)",
      "text-body-sm text-foreground",
    ],
    /*
     * The swatch. It is the meaningful graphic, so its colour has to clear
     * 3:1 against the surface (1.4.11); every `tone` and `color` does, see the
     * ratios beside each. Forced-colors mode repaints the background to
     * transparent, so the shape keeps a `CanvasText` border there and still
     * shows.
     */
    marker: [
      "box-border inline-block shrink-0",
      "forced-colors:border forced-colors:border-solid forced-colors:border-[CanvasText]",
    ],
    // `--foreground` text, 13.30–20.31:1 light and 13.46–18.24:1 dark.
    label: "min-w-0",
    /*
     * A metric's value: the number is the point, so it is the larger type and
     * comes after the label in reading order. `tabular-nums` keeps columns of
     * figures aligned.
     */
    value: "text-title-md tabular-nums text-foreground",
    // A metric stacks its label over its value, beside the swatch.
    text: "flex min-w-0 flex-col",
  },

  variants: {
    /*
     * The marker's shape. In a legend with several series, give each a
     * different shape as well as a colour, so the key does not rely on colour
     * alone (1.4.1).
     */
    marker: {
      dot: { marker: "size-3 rounded-full" },
      square: { marker: "size-3 rounded-xs" },
      line: { marker: "h-1 w-5 rounded-full" },
      ring: {
        marker:
          "size-3 rounded-full border-2 border-solid border-current bg-transparent",
      },
    },

    /*
     * The marker colour, from the semantic tokens. Ranges are across the six
     * surface levels, light / dark; each clears 3:1 (1.4.11).
     */
    tone: {
      // `--foreground-muted`: 6.25–9.55 / 5.67–7.68:1
      neutral: { marker: "bg-foreground-muted text-foreground-muted" },
      // `--accent`: 6.19–9.45 / 7.60–10.30:1
      info: { marker: "bg-accent text-accent" },
      // `--success`: 6.31–9.64 / 7.64–10.35:1
      success: { marker: "bg-success text-success" },
      // `--caution`: 7.00–10.69 / 7.73–10.47:1
      caution: { marker: "bg-caution text-caution" },
      // `--danger`: 6.26–9.56 / 7.04–9.54:1
      danger: { marker: "bg-danger text-danger" },
    },

    /*
     * A palette step instead of a tone, for a legend with more series than
     * tones. Overrides `tone`. Each clears 3:1 on every surface, light / dark
     * minimum: primary-6 3.36 / 4.10, primary-8 6.19 / 7.60, secondary-6
     * 3.06 / 4.64, secondary-8 5.59 / 8.52, neutral-5 4.16 / 3.78,
     * neutral-7 6.25 / 5.67.
     */
    color: {
      "primary-6": { marker: "bg-primary-6 text-primary-6" },
      "primary-8": { marker: "bg-primary-8 text-primary-8" },
      "secondary-6": { marker: "bg-secondary-6 text-secondary-6" },
      "secondary-8": { marker: "bg-secondary-8 text-secondary-8" },
      "neutral-5": { marker: "bg-neutral-5 text-neutral-5" },
      "neutral-7": { marker: "bg-neutral-7 text-neutral-7" },
    },

    /*
     * `legend` is a key in a map or chart legend: swatch and label. `metric`
     * adds a value under the label. `presence` is a status dot beside a name
     * or a state ("Online").
     */
    variant: {
      legend: {},
      metric: { root: "items-start", marker: "mt-[0.3em]" },
      presence: {},
    },

    orientation: {
      horizontal: { list: "flex-row flex-wrap items-center" },
      vertical: { list: "flex-col" },
    },
  },

  // A `ring` marker draws its colour as a border, so it has no fill.
  compoundVariants: [{ marker: "ring", class: { marker: "bg-transparent" } }],

  defaultVariants: {
    marker: "dot",
    tone: "neutral",
    variant: "legend",
    orientation: "horizontal",
  },
});

/**
 * The variant props of {@link keyInfoStyles}: `marker`, `tone`, `color`,
 * `variant` and `orientation`.
 *
 * @remarks
 * `IKeyInfoProps` and `IKeyInfoListProps` extend this and redeclare each
 * variant with a description.
 *
 * @public
 */
type KeyInfoVariants = VariantProps<typeof keyInfoStyles>;

export { keyInfoStyles };
export type { KeyInfoVariants };
