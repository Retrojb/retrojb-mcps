import type { InputVariants } from "@retrojb/ui-core";
import type { ReactNode } from "react";
import type { TextInputProps } from "react-native";

/**
 * Props of the native `Input`.
 *
 * @public
 */
interface INativeInputProps
  extends
    Omit<TextInputProps, "className" | "multiline" | "numberOfLines">,
    Omit<InputVariants, "invalid" | "multiline"> {
  /** The visible label, and the control's accessible name when it is a string. */
  readonly label: ReactNode;
  /** Help text, also read as the accessibility hint when it is a string. */
  readonly description?: ReactNode;
  /** The error. Its presence marks the field invalid and is read first. */
  readonly error?: ReactNode;
  /**
   * Draws no label. The label stays the accessible name when it is a string.
   */
  readonly labelHidden?: InputVariants["labelHidden"];
  /**
   * Control height and type size.
   *
   * @default md
   */
  readonly size?: InputVariants["size"];
  /** A multiline field. */
  readonly textArea?: boolean;
  /**
   * Lines shown by a `textArea`.
   *
   * @default 3
   */
  readonly rows?: number;
  /** Called with the new text, as well as `onChangeText`. */
  readonly onValueChange?: (value: string) => void;
  /** Draws a character count, and a limit when `maxLength` is set. */
  readonly showCount?: boolean;
  /** Classes added to the field, merged after the recipe's. */
  readonly className?: string;
  /** Classes added to the wrapper. */
  readonly rootClassName?: string;
}

export type { INativeInputProps };
