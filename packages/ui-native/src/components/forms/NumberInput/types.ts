import type { NumberInputVariants } from "@retrojb/ui-core";
import type { ReactNode } from "react";
import type { TextInputProps } from "react-native";

/**
 * Props of the native `NumberInput`.
 *
 * @public
 */
interface INativeNumberInputProps
  extends
    Omit<
      TextInputProps,
      | "className"
      | "value"
      | "defaultValue"
      | "onChangeText"
      | "multiline"
      | "editable"
    >,
    NumberInputVariants {
  /** The visible label, and the accessible name when it is a string. */
  readonly label: ReactNode;
  /** Help text under the field. */
  readonly description?: ReactNode;
  /** The error. Its presence marks the field invalid. */
  readonly error?: ReactNode;
  /** Adds an asterisk to the label. */
  readonly required?: boolean;
  /** The value, or `null` for an empty field. Give it to control the field. */
  readonly value?: number | null;
  /** The value at the start, when uncontrolled. */
  readonly defaultValue?: number | null;
  /** Called with the new value, or `null` when the field is emptied. */
  readonly onValueChange?: (value: number | null) => void;
  /** The smallest value. */
  readonly min?: number;
  /** The largest value. */
  readonly max?: number;
  /**
   * How much a button press changes the value.
   *
   * @default 1
   */
  readonly step?: number;
  /** The change for a screen reader's large adjustment. Defaults to ten steps. */
  readonly largeStep?: number;
  /**
   * The increase button's accessible name.
   *
   * @default Increase
   */
  readonly incrementLabel?: string;
  /**
   * The decrease button's accessible name.
   *
   * @default Decrease
   */
  readonly decrementLabel?: string;
  /** Draws no label. It stays the accessible name when it is a string. */
  readonly labelHidden?: boolean;
  /** Stops typing and the buttons, and dims the field. */
  readonly disabled?: boolean;
  /** Stops typing and the buttons, with no dimming. */
  readonly readOnly?: boolean;
  /** Classes added to the text field. */
  readonly className?: string;
  /** Classes added to the wrapper. */
  readonly rootClassName?: string;
}

export type { INativeNumberInputProps };
