import type { RadioGroupVariants, RadioVariants } from "@retrojb/ui-core";
import type { ReactNode } from "react";
import type { ViewProps } from "react-native";

/** One radio of a group, given as data. */
interface INativeRadioGroupOption {
  readonly value: string;
  readonly label: ReactNode;
  readonly description?: ReactNode;
  readonly disabled?: boolean;
}

/**
 * Props of the native `RadioGroup`.
 *
 * @public
 */
interface INativeRadioGroupProps
  extends Omit<ViewProps, "children" | "className">, RadioGroupVariants {
  /** The group's legend. It names the group for a screen reader. */
  readonly label: ReactNode;
  /** Help text under the options. */
  readonly description?: ReactNode;
  /** The error. Its presence marks every radio invalid. */
  readonly error?: ReactNode;
  /** Radios given as data. Use `children` for anything else. */
  readonly options?: readonly INativeRadioGroupOption[];
  /** Your own `Radio` elements. */
  readonly children?: ReactNode;
  /** The selected value. Give it to control the group. */
  readonly value?: string | null;
  /** The selected value at the start, when uncontrolled. */
  readonly defaultValue?: string | null;
  /** Called with the value after a press. */
  readonly onValueChange?: (value: string) => void;
  /**
   * Lays the radios in a column or a row.
   *
   * @default vertical
   */
  readonly orientation?: "vertical" | "horizontal";
  /** Size of every radio that does not set its own. */
  readonly size?: RadioVariants["size"];
  /** Draws no legend. It stays the accessible name when it is a string. */
  readonly labelHidden?: RadioGroupVariants["labelHidden"];
  /** Classes added to the group, merged after the recipe's. */
  readonly className?: string;
}

export type { INativeRadioGroupOption, INativeRadioGroupProps };
