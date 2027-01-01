import type { ComboBoxVariants, IComboBoxMatch } from "@retrojb/ui-core";
import type { ReactNode } from "react";
import type { TextInputProps } from "react-native";

import type { IUseComboBoxOptions } from "../../../hooks/useComboBox";
import type { INativeComboBoxOptionState } from "./Listbox";

/**
 * Props of the native `ComboBox`: the options of the native `useComboBox`, the
 * field's own props and the recipe's variants.
 *
 * @public
 */
interface INativeComboBoxProps<TOption>
  extends
    IUseComboBoxOptions<TOption>,
    Omit<ComboBoxVariants, "invalid" | "placement">,
    Pick<TextInputProps, "autoFocus" | "inputMode"> {
  /** The visible label, and the accessible name when it is a string. */
  readonly label: ReactNode;
  /** Help text under the field. */
  readonly description?: ReactNode;
  /** The error. Its presence marks the field invalid. */
  readonly error?: ReactNode;
  /** Adds an asterisk to the label. */
  readonly required?: boolean;
  /** Text shown while the field is empty. */
  readonly placeholder?: string | undefined;
  /** Shown when nothing matches. Defaults to the `noResults` label. */
  readonly emptyMessage?: ReactNode;
  /**
   * A button that empties the field.
   *
   * @default true
   */
  readonly showClear?: boolean | undefined;
  /**
   * A button that opens and closes the list.
   *
   * @default true
   */
  readonly showToggle?: boolean | undefined;
  /** Draws an option's row yourself. */
  readonly renderOption?:
    | ((
        match: IComboBoxMatch<TOption>,
        state: INativeComboBoxOptionState,
      ) => ReactNode)
    | undefined;
  /** Draws no label. It stays the accessible name when it is a string. */
  readonly labelHidden?: ComboBoxVariants["labelHidden"];
  /** Classes added to the text field, merged after the recipe's. */
  readonly className?: string | undefined;
  /** Classes added to the wrapper. */
  readonly rootClassName?: string | undefined;
  /** Classes added to the list. */
  readonly listboxClassName?: string | undefined;
}

export type { INativeComboBoxProps };
