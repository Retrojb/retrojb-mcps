import type { ComboBoxVariants, IComboBoxMatch } from "@retrojb/ui-core";
import type { ReactNode } from "react";
import type { TextInputProps } from "react-native";

import type { IUseComboBoxOptions } from "../../../hooks/useComboBox";
import type { INativeComboBoxOptionState } from "../ComboBox/Listbox";

/**
 * Props of the native `SearchBox`.
 *
 * @public
 */
interface INativeSearchBoxProps<TOption>
  extends
    Omit<
      IUseComboBoxOptions<TOption>,
      | "onSubmitQuery"
      | "blurBehaviour"
      | "value"
      | "defaultValue"
      | "onValueChange"
    >,
    Omit<ComboBoxVariants, "invalid" | "placement">,
    Pick<TextInputProps, "autoFocus"> {
  /** The visible label, and the accessible name when it is a string. */
  readonly label: ReactNode;
  /** Called with the query when the keyboard's search key is pressed. */
  readonly onSubmit?: ((query: string) => void) | undefined;
  /** Called with the option a suggestion press chooses. */
  readonly onSelect?: ((option: TOption) => void) | undefined;
  /** Draws a submit button with this accessible name. */
  readonly submitLabel?: string | undefined;
  /**
   * Marks the box as a search landmark.
   *
   * @default true
   */
  readonly landmark?: boolean | undefined;
  /** Text shown while the field is empty. */
  readonly placeholder?: string | undefined;
  /** Shown when nothing matches. */
  readonly emptyMessage?: ReactNode;
  /** Help text under the field. */
  readonly description?: ReactNode;
  /** The error. Its presence marks the field invalid. */
  readonly error?: ReactNode;
  /**
   * A button that empties the field.
   *
   * @default true
   */
  readonly showClear?: boolean | undefined;
  /**
   * A button that opens and closes the suggestions.
   *
   * @default false
   */
  readonly showToggle?: boolean | undefined;
  /** Draws a suggestion's row yourself. */
  readonly renderOption?:
    | ((
        match: IComboBoxMatch<TOption>,
        state: INativeComboBoxOptionState,
      ) => ReactNode)
    | undefined;
  /** Draws no label. It stays the accessible name when it is a string. */
  readonly labelHidden?: ComboBoxVariants["labelHidden"];
  /** Classes added to the text field. */
  readonly className?: string | undefined;
  /** Classes added to the wrapper. */
  readonly rootClassName?: string | undefined;
  /** Classes added to the suggestions. */
  readonly listboxClassName?: string | undefined;
}

export type { INativeSearchBoxProps };
