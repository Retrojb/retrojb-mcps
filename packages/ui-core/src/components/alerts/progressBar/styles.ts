/*
 * The shared half of `ProgressBar`'s recipe. Slots, top down: `root`, `header`,
 * `label`, `value`, `track`, `indicator`, `description`. The web layer adds what
 * only a browser understands: `sr-only`, forced-colors, the width transition,
 * and the indeterminate animation with its reduced-motion stripes.
 *
 * The track has a `--border-strong` edge (1.4.11): the reader judges "how far
 * along" by comparing the fill with the space left, so the track's extent is
 * information. `--border-strong` is 4.16 / 4.41:1 on `--background`, and
 * `--border` would fail.
 *
 * `tone` recolours the fill and nothing else (1.4.1): "Upload failed" has to be
 * said in the label, the value text or the description as well.
 *
 * The fill colour is set as `color`, so on the web `bg-current` and the
 * reduced-motion stripes both pick it up from one class. React Native has no
 * `currentColor`, so the native layer maps each tone to a background class.
 */
import { tv, type VariantProps } from "../../../lib/tv";
import type { AlertTone } from "../tone";

// Ratios are against the `--surface-base` track, light / dark.
const PROGRESS_TONE = {
  /** 8.82 / 9.72:1 */
  info: { indicator: "text-accent" },
  /** 8.99 / 9.77:1 */
  success: { indicator: "text-success" },
  /** 9.97 / 9.88:1 */
  caution: { indicator: "text-caution" },
  /** 8.91 / 9.00:1 */
  danger: { indicator: "text-danger" },
} as const satisfies Record<AlertTone, { indicator: string }>;

const progressBarStyles = tv({
  slots: {
    root: "min-w-0 flex-col",
    header: "flex flex-row min-w-0 items-baseline gap-(--space-2)",
    // 13.30 / 15.72:1 on --background, 18.95 / 17.21:1 on --surface-base.
    label: "min-w-0 text-foreground",
    // 6.25 / 6.62:1 on --background, 8.91 / 7.25:1 on --surface-base.
    value: "ms-auto shrink-0 text-foreground-muted",
    track:
      "relative w-full overflow-hidden rounded-control border border-border-strong bg-surface-base",
    indicator: "block h-full",
    // 6.25 / 6.62:1 on --background, 8.91 / 7.25:1 on --surface-base.
    description: "m-0 text-body-sm text-foreground-muted",
  },
  variants: {
    // Track 8 / 12 / 16px, border included. A size, so density does not change it.
    size: {
      sm: {
        root: "gap-(--space-1)",
        label: "text-label-sm",
        value: "text-label-sm",
        track: "h-2",
      },
      md: {
        root: "gap-(--space-2)",
        label: "text-label-md",
        value: "text-label-md",
        track: "h-3",
      },
      lg: {
        root: "gap-(--space-2)",
        label: "text-label-lg",
        value: "text-label-lg",
        track: "h-4",
      },
    },
    tone: PROGRESS_TONE,
    fullWidth: {
      true: { root: "flex w-full" },
      false: { root: "inline-flex w-xs max-w-full" },
    },
    // The web hides the label visually and keeps it for screen readers. The
    // native component keeps it as the accessibility label and draws nothing.
    labelHidden: {
      true: {},
    },
    // Whether the readout is drawn. The component decides; no class.
    showValue: {
      true: {},
      false: {},
    },
    indeterminate: {
      false: {},
      // A 40% segment that the web slides across and the native layer animates.
      true: { indicator: "absolute inset-y-0 start-0 w-2/5" },
    },
  },
  defaultVariants: {
    size: "md",
    tone: "info",
    fullWidth: true,
    labelHidden: false,
    showValue: false,
    indeterminate: false,
  },
});

export { progressBarStyles };
export type ProgressBarVariants = VariantProps<typeof progressBarStyles>;
