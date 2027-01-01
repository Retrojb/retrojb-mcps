import type { SliderVariants } from "@retrojb/ui-core";
import type { ReactNode } from "react";
import type { ViewProps } from "react-native";

interface INativeSliderBaseProps
  extends
    Omit<ViewProps, "children" | "className">,
    Omit<SliderVariants, "invalid"> {
  /** The visible label, and the accessible name when it is a string. */
  readonly label: ReactNode;
  /** Help text under the slider. */
  readonly description?: ReactNode;
  /** The error. Its presence marks the slider invalid. */
  readonly error?: ReactNode;
  /**
   * The smallest value.
   *
   * @default 0
   */
  readonly min?: number;
  /**
   * The largest value.
   *
   * @default 100
   */
  readonly max?: number;
  /**
   * The size of one step. A drag snaps to it.
   *
   * @default 1
   */
  readonly step?: number;
  /** The change for a screen reader's large adjustment. Defaults to ten steps. */
  readonly largeStep?: number;
  /** Turns a value into the text shown and read. */
  readonly formatValue?: (value: number) => string;
  /**
   * Shows the value beside the label.
   *
   * @default true
   */
  readonly showValue?: boolean;
  /** Draws no label. It stays the accessible name when it is a string. */
  readonly labelHidden?: boolean;
  /** Stops dragging and adjusting, and dims the slider. */
  readonly disabled?: boolean;
  /** Classes added to the wrapper. */
  readonly className?: string;
}

/** One thumb. */
interface INativeSliderSingleProps extends INativeSliderBaseProps {
  readonly range?: false;
  readonly value?: number;
  readonly defaultValue?: number;
  readonly onValueChange?: (value: number) => void;
  readonly thumbLabels?: never;
}

/** Two thumbs, for a range. */
interface INativeSliderRangeProps extends INativeSliderBaseProps {
  readonly range: true;
  readonly value?: readonly [number, number];
  readonly defaultValue?: readonly [number, number];
  readonly onValueChange?: (value: [number, number]) => void;
  /**
   * The thumbs' names.
   *
   * @default ["Minimum", "Maximum"]
   */
  readonly thumbLabels?: readonly [string, string];
}

/**
 * Props of the native `Slider`.
 *
 * @public
 */
type INativeSliderProps = INativeSliderSingleProps | INativeSliderRangeProps;

export type {
  INativeSliderBaseProps,
  INativeSliderProps,
  INativeSliderRangeProps,
  INativeSliderSingleProps,
};
