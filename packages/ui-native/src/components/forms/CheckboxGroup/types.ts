import type { ReactNode } from "react";
import type { ViewProps } from "react-native";

/** One checkbox of a group, given as data. */
interface INativeCheckboxGroupOption {
  readonly value: string;
  readonly label: ReactNode;
  readonly description?: ReactNode;
  readonly disabled?: boolean;
}

/**
 * Props of the native `CheckboxGroup`.
 *
 * @public
 */
interface INativeCheckboxGroupProps extends Omit<
  ViewProps,
  "children" | "className"
> {
  /** The group's legend. It names the group for a screen reader. */
  readonly label: ReactNode;
  /** Help text under the legend. */
  readonly description?: ReactNode;
  /** The error. Its presence marks every checkbox invalid. */
  readonly error?: ReactNode;
  /** Checkboxes given as data. Use `children` for anything else. */
  readonly options?: readonly INativeCheckboxGroupOption[];
  /** Your own `Checkbox` elements, each with a `value`. */
  readonly children?: ReactNode;
  /** The checked values. Give it to control the group. */
  readonly value?: readonly string[];
  /** The checked values at the start, when uncontrolled. */
  readonly defaultValue?: readonly string[];
  /** Called with the checked values after a press. */
  readonly onValueChange?: (value: string[]) => void;
  /** Classes added to the group, merged after the recipe's. */
  readonly className?: string;
}

export type { INativeCheckboxGroupOption, INativeCheckboxGroupProps };
