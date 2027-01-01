import type { FieldVariants } from "@retrojb/ui-core";
import type { ReactNode } from "react";
import type { ViewProps } from "react-native";

/**
 * Props of the native `Field`.
 *
 * @public
 */
interface INativeFieldProps
  extends Omit<ViewProps, "children" | "className">, FieldVariants {
  /** The visible label. */
  readonly label: ReactNode;
  /** Help text under the control. */
  readonly description?: ReactNode;
  /** The error. Its presence marks the field invalid. */
  readonly error?: ReactNode;
  /** Adds an asterisk to the label. */
  readonly required?: boolean;
  /**
   * Leaves the label out of the layout. Give the control its own
   * `accessibilityLabel`, because nothing here names it.
   */
  readonly labelHidden?: FieldVariants["labelHidden"];
  /** The control. */
  readonly children: ReactNode;
  /** Classes added to the root, merged after the recipe's. */
  readonly className?: string;
}

export type { INativeFieldProps };
