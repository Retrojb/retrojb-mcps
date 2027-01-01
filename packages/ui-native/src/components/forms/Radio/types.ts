import type { RadioVariants } from "@retrojb/ui-core";
import type { ReactNode } from "react";
import type { ViewProps } from "react-native";

/**
 * Props of the native `Radio`. It belongs in a `RadioGroup`, which holds the
 * selected value.
 *
 * @public
 */
interface INativeRadioProps
  extends
    Omit<ViewProps, "children" | "className">,
    Omit<RadioVariants, "invalid"> {
  /** The visible label, and the accessible name when it is a string. */
  readonly label: ReactNode;
  /** Help text, indented under the label. */
  readonly description?: ReactNode;
  /** The error. Its presence marks the radio invalid. */
  readonly error?: ReactNode;
  /** The value the group selects when this radio is pressed. */
  readonly value: string;
  /**
   * Box size. A radio in a group takes the group's size unless it sets one.
   *
   * @default md
   */
  readonly size?: RadioVariants["size"];
  /** Stops presses and dims it. */
  readonly disabled?: boolean;
  /** Classes added to the circle, merged after the recipe's. */
  readonly className?: string;
  /** Classes added to the wrapper. */
  readonly rootClassName?: string;
}

export type { INativeRadioProps };
