import type { RatingVariants } from "@retrojb/ui-core";
import type { ReactNode } from "react";
import type { ViewProps } from "react-native";

/** The two answers of a thumbs rating. */
type ThumbsValue = "up" | "down";

interface INativeRatingBaseProps
  extends
    Omit<ViewProps, "children" | "className">,
    Omit<RatingVariants, "invalid"> {
  /** The legend. It names the group for a screen reader. */
  readonly label: ReactNode;
  /** Help text under the rating. */
  readonly description?: ReactNode;
  /** The error. Its presence marks the rating invalid. */
  readonly error?: ReactNode;
  /** Stops a second press on the chosen value from clearing it. */
  readonly required?: boolean;
  /**
   * Control size.
   *
   * @default md
   */
  readonly size?: RatingVariants["size"];
  /** Draws no legend. It stays the accessible name when it is a string. */
  readonly labelHidden?: boolean;
  /** Stops presses and dims the rating. */
  readonly disabled?: boolean;
  /** Classes added to the group. */
  readonly className?: string;
}

/** A row of stars. */
interface INativeRatingStarsProps extends INativeRatingBaseProps {
  readonly variant?: "stars";
  /** The rating, or `null` for none. Give it to control the component. */
  readonly value?: number | null;
  /** The rating at the start, when uncontrolled. */
  readonly defaultValue?: number | null;
  /** Called with the new rating, or `null` when it is cleared. */
  readonly onValueChange?: (value: number | null) => void;
  /**
   * How many stars.
   *
   * @default 5
   */
  readonly max?: number;
  /** The accessible name of each star. Defaults to "1 star", "2 stars". */
  readonly formatStarLabel?: (stars: number, max: number) => string;
  readonly upLabel?: never;
  readonly downLabel?: never;
}

/** A thumbs up and a thumbs down. */
interface INativeRatingThumbsProps extends INativeRatingBaseProps {
  readonly variant: "thumbs";
  readonly value?: ThumbsValue | null;
  readonly defaultValue?: ThumbsValue | null;
  readonly onValueChange?: (value: ThumbsValue | null) => void;
  /**
   * The up button's accessible name.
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
 * Props of the native `Rating`.
 *
 * @public
 */
type INativeRatingProps = INativeRatingStarsProps | INativeRatingThumbsProps;

export type {
  INativeRatingBaseProps,
  INativeRatingProps,
  INativeRatingStarsProps,
  INativeRatingThumbsProps,
  ThumbsValue,
};
