import type { SegmentedControlVariants } from "@retrojb/ui-core";
import type { ReactNode } from "react";
import type { ViewProps } from "react-native";

/** One segment. */
interface INativeSegmentedControlOption {
  readonly value: string;
  /** A string is drawn in the segment's type role and is its accessible name. */
  readonly label: ReactNode;
  readonly disabled?: boolean;
}

/**
 * Props of the native `SegmentedControl`.
 *
 * @public
 */
interface INativeSegmentedControlProps
  extends Omit<ViewProps, "children" | "className">, SegmentedControlVariants {
  /** The legend. It names the group for a screen reader. */
  readonly label: ReactNode;
  /** The segments. */
  readonly options: readonly INativeSegmentedControlOption[];
  /** The selected value. Give it to control the component. */
  readonly value?: string | null;
  /** The selected value at the start, when uncontrolled. */
  readonly defaultValue?: string | null;
  /** Called with the value after a press. */
  readonly onValueChange?: (value: string) => void;
  /** Draws no legend. It stays the accessible name. */
  readonly labelHidden?: SegmentedControlVariants["labelHidden"];
  /** Classes added to the group, merged after the recipe's. */
  readonly className?: string;
}

export type { INativeSegmentedControlOption, INativeSegmentedControlProps };
