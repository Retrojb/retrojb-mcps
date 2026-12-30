/*
 * The native layer of the `Skeleton` recipe: the fill and a fixed text height.
 *
 * The web draws a moving gradient. React Native has no CSS gradient or
 * keyframes, so the fill is `--surface-sunken` and the component pulses its
 * opacity.
 */
import { skeletonStyles as skeletonCoreStyles, tv } from "@retrojb/ui-core";

const skeletonStyles = tv({
  extend: skeletonCoreStyles,
  slots: { shape: "bg-surface-sunken" },
  variants: {
    shape: {
      // One 16 pt line, where the web uses `1em` of the surrounding text.
      text: { shape: "h-4" },
    },
  },
});

export { skeletonStyles };
