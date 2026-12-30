/*
 * The native layer of the `ProgressBar` recipe.
 *
 * The core colours the fill with `text-*`, because the web fills it with
 * `bg-current`. React Native has no `currentColor`, so each tone also gets the
 * matching background here. Same tokens, same contrast against the track.
 */
import {
  progressBarStyles as progressBarCoreStyles,
  tv,
} from "@retrojb/ui-core";

const progressBarStyles = tv({
  extend: progressBarCoreStyles,
  slots: { indicator: "" },
  variants: {
    tone: {
      info: { indicator: "bg-accent" },
      success: { indicator: "bg-success" },
      caution: { indicator: "bg-caution" },
      danger: { indicator: "bg-danger" },
    },
  },
});

export { progressBarStyles };
