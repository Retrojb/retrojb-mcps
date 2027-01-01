import type { ReactNode } from "react";
import type { ViewProps } from "react-native";

/**
 * Props of the native `Checkbox`.
 *
 * @public
 */
interface INativeCheckboxProps extends Omit<
  ViewProps,
  "children" | "className"
> {
  /** The visible label, and the accessible name when it is a string. */
  readonly label: ReactNode;
  /** Help text, indented under the label. */
  readonly description?: ReactNode;
  /** The error. Its presence marks the checkbox invalid. */
  readonly error?: ReactNode;
  /** Whether it is checked. Give it to control the checkbox. */
  readonly checked?: boolean;
  /** Whether it starts checked, when uncontrolled. */
  readonly defaultChecked?: boolean;
  /** Shows a dash and reports `mixed`, whatever `checked` is. */
  readonly indeterminate?: boolean;
  /** Called with the new state after a press. */
  readonly onCheckedChange?: (checked: boolean) => void;
  /** Stops presses and dims it. */
  readonly disabled?: boolean;
  /** The value a `CheckboxGroup` collects. */
  readonly value?: string;
  /** Classes added to the box, merged after the recipe's. */
  readonly className?: string;
  /** Classes added to the wrapper. */
  readonly rootClassName?: string;
}

export type { INativeCheckboxProps };
