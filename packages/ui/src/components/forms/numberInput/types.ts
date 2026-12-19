import type { ComponentPropsWithRef, ReactNode } from "react";

import type { NumberInputVariants } from "./styles";

/**
 * The props of `NumberInput`.
 *
 * The native attributes of the `<input>` pass through to it, except the ones
 * the component owns: `type` (it is a text field with `role="spinbutton"`),
 * `role`, `size` (a variant), and `value`, `defaultValue`, `min`, `max` and
 * `step`, which are numbers here rather than strings.
 *
 * @public
 */
interface INumberInputProps
  extends
    Omit<
      ComponentPropsWithRef<"input">,
      | "size"
      | "type"
      | "role"
      | "value"
      | "defaultValue"
      | "min"
      | "max"
      | "step"
      | "children"
    >,
    NumberInputVariants {
  /**
   * The visible label. Required, deliberately.
   *
   * A field with no label is the most common WCAG failure there is (4.1.2,
   * and 3.3.2 for the missing instruction), and the step buttons alone do not
   * say what is being counted. Use `labelHidden` when the design has no room
   * for visible text; the label still names the field.
   */
  readonly label: ReactNode;

  /** Helper text under the field, wired with `aria-describedby`. */
  readonly description?: ReactNode;

  /**
   * The validation message. Presence turns the border red, sets
   * `aria-invalid` and renders the message, wired with `aria-describedby`.
   */
  readonly error?: ReactNode;

  /** Wrapper class. `className` goes to the `<input>` itself. */
  readonly rootClassName?: string;

  /**
   * The controlled value. `null` is an empty field. Leave it `undefined` for
   * an uncontrolled field, and use `defaultValue`.
   */
  readonly value?: number | null;

  /**
   * The starting value of an uncontrolled field. `null` starts it empty.
   *
   * @default null
   */
  readonly defaultValue?: number | null;

  /**
   * Called with the new value when one is committed: after a step, on Enter
   * and when the field loses focus. Typing alone does not call it, so a
   * half-typed `-` or `1.` is never reported. `null` means the field was
   * cleared.
   */
  readonly onValueChange?: (value: number | null) => void;

  /**
   * The lowest value. A typed value below it is raised to it, the decrease
   * button is disabled at it, and Home jumps to it.
   */
  readonly min?: number;

  /**
   * The highest value. A typed value above it is lowered to it, the increase
   * button is disabled at it, and End jumps to it.
   */
  readonly max?: number;

  /**
   * What the buttons and the arrow keys add or take away. Values are rounded
   * to its decimal places, so `0.1` keeps one decimal and avoids
   * `0.30000000000000004`.
   *
   * @default 1
   */
  readonly step?: number;

  /**
   * What Page Up and Page Down add or take away.
   *
   * @default step × 10
   */
  readonly largeStep?: number;

  /**
   * The increase button's accessible name. Override it to translate it, or to
   * name the unit ("Add a guest").
   *
   * @default Increase
   */
  readonly incrementLabel?: string;

  /**
   * The decrease button's accessible name. Override it to translate it, or to
   * name the unit ("Remove a guest").
   *
   * @default Decrease
   */
  readonly decrementLabel?: string;

  /**
   * Where the step buttons go. `stacked` puts increase above the field and
   * decrease below it. `inline` puts decrease before the field and increase
   * after it, for a row with no vertical room.
   *
   * @default stacked
   */
  readonly layout?: NumberInputVariants["layout"];

  /**
   * Height of the field and each button: 32px (`sm`), 40px (`md`) or 48px
   * (`lg`), matching `Input` and `Button`. The field is twice as wide as it is
   * tall.
   *
   * @default md
   */
  readonly size?: NumberInputVariants["size"];

  /**
   * Hides the label visually. It stays in the accessibility tree as the
   * field's name.
   *
   * @default false
   */
  readonly labelHidden?: boolean;
}

export type { INumberInputProps };
