import type { ComponentPropsWithRef, ReactNode } from "react";

import type { RatingVariants } from "./styles";

/**
 * A thumbs rating: `up`, `down`, or `null` for neither.
 *
 * @public
 */
type ThumbsValue = "up" | "down";

/**
 * What both `Rating` variants share: the label and messages, the size, and
 * the fieldset's native props.
 *
 * @public
 */
interface IRatingBaseProps
  extends
    Omit<
      ComponentPropsWithRef<"fieldset">,
      "children" | "defaultValue" | "onChange" | "role"
    >,
    Omit<RatingVariants, "invalid"> {
  /**
   * What is being rated, rendered as the `<legend>`. Required, deliberately:
   * five stars or two thumbs say nothing about what they rate, and the legend
   * is the group's accessible name (1.3.1, 4.1.2). Use `labelHidden` when the
   * design has no room for it.
   */
  readonly label: ReactNode;

  /** Helper text under the label, wired with `aria-describedby`. */
  readonly description?: ReactNode;

  /**
   * The validation message. Presence turns the stars red, sets
   * `aria-invalid` on each control, and renders the message.
   */
  readonly error?: ReactNode;

  /**
   * A rating must be given. The stars then cannot be cleared by pressing the
   * chosen one again, and the browser checks them on submit.
   */
  readonly required?: boolean;

  /**
   * The form field name. Stars submit the number; thumbs submit `up` or
   * `down` from a hidden input. Generated when omitted.
   */
  readonly name?: string;

  /**
   * Size of each target: 32px (`sm`), 40px (`md`) or 48px (`lg`). Only `lg`
   * meets the 44px AAA target (2.5.5).
   *
   * @default md
   */
  readonly size?: RatingVariants["size"];

  /**
   * Hides the label visually. It stays the group's accessible name.
   *
   * @default false
   */
  readonly labelHidden?: boolean;
}

/**
 * A 1 to `max` star rating.
 *
 * @public
 */
interface IRatingStarsProps extends IRatingBaseProps {
  /**
   * `stars` is a row of stars, one radio each. `thumbs` is a pair of
   * toggle buttons, up and down.
   *
   * @default stars
   */
  readonly variant?: "stars";

  /** The chosen number of stars. `null` is none; `undefined` is uncontrolled. */
  readonly value?: number | null;

  /**
   * The starting value of an uncontrolled rating.
   *
   * @default null
   */
  readonly defaultValue?: number | null;

  /** Called with the new number of stars, or `null` when it is cleared. */
  readonly onValueChange?: (value: number | null) => void;

  /**
   * How many stars there are.
   *
   * @default 5
   */
  readonly max?: number;

  /**
   * Each star's accessible name. Override it to translate it.
   *
   * @default `n star` or `n stars`
   */
  readonly formatStarLabel?: (stars: number, max: number) => string;

  readonly upLabel?: never;
  readonly downLabel?: never;
}

/**
 * A thumbs up / thumbs down rating.
 *
 * @public
 */
interface IRatingThumbsProps extends IRatingBaseProps {
  /** `thumbs`: a pair of toggle buttons, up and down. */
  readonly variant: "thumbs";

  /** The pressed thumb. `null` is neither; `undefined` is uncontrolled. */
  readonly value?: ThumbsValue | null;

  /** The starting value of an uncontrolled rating; `null` by default. */
  readonly defaultValue?: ThumbsValue | null;

  /** Called with `up`, `down`, or `null` when the pressed thumb is released. */
  readonly onValueChange?: (value: ThumbsValue | null) => void;

  /**
   * The up button's accessible name. Override it to translate it, or to say
   * what it means ("Helpful").
   *
   * @default Thumbs up
   */
  readonly upLabel?: string;

  /**
   * The down button's accessible name.
   *
   * @default Thumbs down
   */
  readonly downLabel?: string;

  readonly max?: never;
  readonly formatStarLabel?: never;
}

/**
 * The props of `Rating`: stars, or thumbs with `variant="thumbs"`.
 *
 * A type alias rather than an interface because it is a union. `variant`
 * picks the value type: a number of stars, or `up` and `down`.
 *
 * @public
 */
type IRatingProps = IRatingStarsProps | IRatingThumbsProps;

export type {
  IRatingBaseProps,
  IRatingProps,
  IRatingStarsProps,
  IRatingThumbsProps,
  ThumbsValue,
};
