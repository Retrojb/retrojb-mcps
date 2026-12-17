import type { ComponentPropsWithRef, ReactNode } from "react";

import type { InputVariants } from "./styles";

/**
 * What both `Input` modes share: the label, description and error wiring, the
 * size, and the value-change callback.
 *
 * @public
 */
interface IInputBaseProps extends Omit<InputVariants, "invalid" | "multiline"> {
  /**
   * The visible label. Required, deliberately.
   *
   * An input with no label is the single most common WCAG failure there is
   * (4.1.2, and 3.3.2 for the missing instruction). Making this a required prop
   * means the type checker catches it, rather than an audit catching it later.
   * Use `labelHidden` when the design has no room for visible label text — the
   * label still exists for assistive technology.
   */
  readonly label: ReactNode;

  /** Helper text, wired to the input with `aria-describedby`. */
  readonly description?: ReactNode;

  /**
   * The validation message. Presence switches the control into its invalid
   * state and sets `aria-invalid`, so there is no way to show the styling
   * without announcing it.
   */
  readonly error?: ReactNode;

  /** Wrapper class. `className` goes to the input itself. */
  readonly rootClassName?: string;

  /**
   * Called with the input's new value on every change, after `onChange`.
   *
   * The package's convention for value changes, shared with `ComboBox`,
   * `RadioGroup` and `SegmentedControl`. Pair it with `value` to control the
   * input, or with `defaultValue` to observe an uncontrolled one.
   */
  readonly onValueChange?: (value: string) => void;

  /**
   * Height for the single-line input: 32px (`sm`), 40px (`md`) or 48px
   * (`lg`). A text area uses it for its padding and type size.
   *
   * @default md
   */
  readonly size?: InputVariants["size"];

  /**
   * Hides the label visually. It stays in the accessibility tree as the
   * control's name.
   *
   * @default false
   */
  readonly labelHidden?: InputVariants["labelHidden"];

  /**
   * Shows a "12 / 200" character count under the control. Shown by default
   * when `maxLength` is set; pass `false` to hide it, or `true` to count with
   * no limit.
   */
  readonly showCount?: boolean;
}

/**
 * A single-line `<input>`.
 *
 * @public
 */
interface IInputFieldProps
  extends IInputBaseProps, Omit<ComponentPropsWithRef<"input">, "size"> {
  /**
   * Renders a multi-line `<textarea>` instead of an `<input>`. Set it to `true`
   * for a text area, which then takes `rows` and `maxRows`.
   *
   * @default false
   */
  readonly textArea?: false;
}

/**
 * A multi-line `<textarea>` that grows with its content.
 *
 * @public
 */
interface ITextAreaProps
  extends IInputBaseProps, ComponentPropsWithRef<"textarea"> {
  /** Renders a multi-line `<textarea>` instead of an `<input>`. */
  readonly textArea: true;

  /**
   * The height in lines when the text area is empty, and the least it shrinks
   * to. It grows by a line as the text needs one.
   *
   * @default 3
   */
  rows?: number;

  /**
   * The most lines it grows to before it scrolls. Leave it unset to grow
   * without limit.
   */
  readonly maxRows?: number;
}

/**
 * The props of `Input`: a single-line input, or a text area with
 * `textArea`.
 *
 * A type alias rather than an interface because it is a union. `textArea`
 * picks the element, so the native props and event types are the right ones
 * for each.
 *
 * @public
 */
type IInputProps = IInputFieldProps | ITextAreaProps;

export type { IInputBaseProps, IInputFieldProps, IInputProps, ITextAreaProps };
