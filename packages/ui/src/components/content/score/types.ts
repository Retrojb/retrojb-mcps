import type { ComponentPropsWithRef } from "react";

import type { ScoreVariants } from "./styles";

/**
 * The props of `Score`. Native attributes pass through to the root `<span>`.
 *
 * @public
 */
interface IScoreProps
  extends Omit<ComponentPropsWithRef<"span">, "children">, ScoreVariants {
  /**
   * The score, from 0 to `max`. Fractions fill part of a star: 4.3 fills
   * four stars and three tenths of the fifth. Values outside the range are
   * clamped.
   */
  readonly value: number;

  /**
   * The number of stars, and the top of the scale.
   *
   * @default 5
   */
  readonly max?: number;

  /**
   * How many ratings the score is from. Shown after it, as "(128 reviews)"
   * by default.
   */
  readonly count?: number;

  /**
   * Shows the number, such as "4.3", beside the stars.
   *
   * @default true
   */
  readonly showValue?: boolean;

  /**
   * Decimal places in the shown number and the spoken one.
   *
   * @default 1
   */
  readonly precision?: number;

  /**
   * The accessible name of the stars. Override it to translate it.
   *
   * @default Rated `value` out of `max`
   */
  readonly formatLabel?: (value: string, max: number) => string;

  /**
   * The count's text. Override it to translate it or to name the unit.
   *
   * @default `n` reviews
   */
  readonly formatCount?: (count: number) => string;

  /**
   * Text and star size: `body-sm` with 16px stars, `body-md` with 20px or
   * `body-lg` with 24px.
   *
   * @default md
   */
  readonly size?: ScoreVariants["size"];
}

export type { IScoreProps };
