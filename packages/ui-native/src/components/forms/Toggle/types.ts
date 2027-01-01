import type { ToggleVariants } from "@retrojb/ui-core";
import type { ReactNode } from "react";
import type { ViewProps } from "react-native";

/**
 * Props of the native `Toggle`.
 *
 * @public
 */
interface INativeToggleProps
  extends
    Omit<ViewProps, "children" | "className">,
    Omit<ToggleVariants, "invalid"> {
  /** The visible label, and the accessible name when it is a string. */
  readonly label: ReactNode;
  /** Help text under the label. */
  readonly description?: ReactNode;
  /** The error. Its presence marks the toggle invalid. */
  readonly error?: ReactNode;
  /** Whether it is on. Give it to control the toggle. */
  readonly checked?: boolean;
  /** Whether it starts on, when uncontrolled. */
  readonly defaultChecked?: boolean;
  /** Called with the new state after a press. */
  readonly onCheckedChange?: (checked: boolean) => void;
  /** Stops presses and dims it. */
  readonly disabled?: boolean;
  /**
   * Switch size.
   *
   * @default md
   */
  readonly size?: ToggleVariants["size"];
  /**
   * Which side of the switch the label is on.
   *
   * @default start
   */
  readonly labelPosition?: ToggleVariants["labelPosition"];
  /** Classes added to the track, merged after the recipe's. */
  readonly className?: string;
  /** Classes added to the wrapper. */
  readonly rootClassName?: string;
}

export type { INativeToggleProps };
