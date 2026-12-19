import type { ComponentPropsWithRef, ReactNode } from "react";

/**
 * What both `Slider` modes share.
 *
 * @public
 */
interface ISliderBaseProps extends Omit<
  ComponentPropsWithRef<"div">,
  "children" | "defaultValue" | "onChange" | "role"
> {
  /**
   * The visible label. Required: it names the slider, and in range mode it
   * names both thumbs with `thumbLabels` ("Price, Minimum"). Use
   * `labelHidden` when the design has no room for it.
   */
  readonly label: ReactNode;

  /** Helper text under the slider, wired with `aria-describedby`. */
  readonly description?: ReactNode;

  /** The validation message. Presence sets `aria-invalid` on each thumb. */
  readonly error?: ReactNode;

  /**
   * The lowest value.
   *
   * @default 0
   */
  readonly min?: number;

  /**
   * The highest value.
   *
   * @default 100
   */
  readonly max?: number;

  /**
   * The amount the arrow keys change the value by, and the value's
   * precision: values are rounded to a whole number of steps from `min`.
   *
   * @default 1
   */
  readonly step?: number;

  /**
   * What Page Up and Page Down change the value by.
   *
   * @default step × 10
   */
  readonly largeStep?: number;

  /**
   * Formats a value for the readout and for `aria-valuetext`, so a screen
   * reader says "90 degrees" rather than "90". Use it for the unit.
   *
   * @default String
   */
  readonly formatValue?: (value: number) => string;

  /**
   * Shows the formatted value beside the label.
   *
   * @default true
   */
  readonly showValue?: boolean;

  /**
   * Hides the label visually. It stays the slider's accessible name.
   *
   * @default false
   */
  readonly labelHidden?: boolean;

  /** Disables the slider. The thumbs leave the tab order. */
  readonly disabled?: boolean;

  /**
   * The form field name. Each value is submitted from a hidden input with
   * this name: one in single mode, two in range mode.
   */
  readonly name?: string;
}

/**
 * One thumb, one number.
 *
 * @public
 */
interface ISliderSingleProps extends ISliderBaseProps {
  /**
   * `true` for two thumbs that pick a range. Leave it off for one value.
   *
   * @default false
   */
  readonly range?: false;

  /** The controlled value. Leave `undefined` for an uncontrolled slider. */
  readonly value?: number;

  /**
   * The starting value of an uncontrolled slider: `min`, or `[min, max]`
   * with `range`.
   *
   * @default min
   */
  readonly defaultValue?: number;

  /** Called with the new value as it changes, including during a drag. */
  readonly onValueChange?: (value: number) => void;

  readonly thumbLabels?: never;
}

/**
 * Two thumbs, a `[low, high]` range.
 *
 * @public
 */
interface ISliderRangeProps extends ISliderBaseProps {
  /** Two thumbs that pick a range. */
  readonly range: true;

  /** The controlled range. The thumbs can meet but not cross. */
  readonly value?: readonly [number, number];

  /** The starting range of an uncontrolled slider; `[min, max]` by default. */
  readonly defaultValue?: readonly [number, number];

  /** Called with the new range as it changes, including during a drag. */
  readonly onValueChange?: (value: [number, number]) => void;

  /**
   * The two thumbs' names, read after the label. Override them to translate
   * them or to say what the ends mean ("From", "To").
   *
   * @default ["Minimum", "Maximum"]
   */
  readonly thumbLabels?: readonly [string, string];
}

/**
 * The props of `Slider`: one value, or a range with `range`.
 *
 * A type alias rather than an interface because it is a union. `range`
 * picks the value type: a number or a pair.
 *
 * @public
 */
type ISliderProps = ISliderSingleProps | ISliderRangeProps;

export type {
  ISliderBaseProps,
  ISliderProps,
  ISliderRangeProps,
  ISliderSingleProps,
};
