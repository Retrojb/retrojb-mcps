import type { IProgressBarValue, ProgressBarVariants } from "@retrojb/ui-core";
import type { ViewProps } from "react-native";

/**
 * Props of the native `ProgressBar`.
 *
 * @public
 */
interface INativeProgressBarProps
  extends
    Omit<ViewProps, "children" | "className" | "role">,
    Omit<ProgressBarVariants, "indeterminate" | "showValue"> {
  /**
   * The visible label, and the progress bar's accessible name. Required, as on
   * the web. A string here, where the web takes any node, because the name is
   * read by the screen reader and has to be text.
   */
  readonly label: string;
  /** Helper text under the bar. */
  readonly description?: string;
  /** The current value. Leave it out, or pass `null`, for an indeterminate bar. */
  readonly value?: number | null;
  /** @default 0 */
  readonly min?: number;
  /** @default 100 */
  readonly max?: number;
  /** What the screen reader says instead of the number, such as "3 of 10 files". */
  readonly valueText?: string;
  /** Draws the readout beside the label. */
  readonly showValue?: boolean;
  /** Turns the value into the readout. Defaults to a whole percentage. */
  readonly formatValue?: (progress: IProgressBarValue) => string;
  /** Classes added to the track, merged after the recipe's. */
  readonly className?: string;
  /** Classes added to the outer view. */
  readonly rootClassName?: string;
}

export type { INativeProgressBarProps };
