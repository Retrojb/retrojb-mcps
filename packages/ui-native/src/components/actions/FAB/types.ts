import type { FABVariants } from "@retrojb/ui-core";
import type { IconName } from "@expo/ui";
import type { PressableProps } from "react-native";

import type { INativeMenuAction } from "../dropdownMenu";

/**
 * The props every native FAB shares.
 *
 * @public
 */
interface INativeFABBaseProps extends Omit<
  PressableProps,
  | "children"
  | "className"
  | "disabled"
  | "accessibilityLabel"
  | "aria-label"
  | "onPress"
> {
  /**
   * The accessible name, always. Visible text only with `extended`. Required,
   * as on the web.
   */
  readonly label: string;
  /**
   * The icon: an SF Symbol name on iOS and an XML vector drawable on Android.
   * Use `Icon.select` from `@expo/ui` to give both.
   */
  readonly icon: IconName;
  /**
   * Visual weight.
   *
   * @default primary
   */
  readonly intent?: FABVariants["intent"];
  /**
   * Size. Only `lg` is 48, the platforms' touch target.
   *
   * @default lg
   */
  readonly size?: FABVariants["size"];
  /**
   * Shows `label` beside the icon, as a pill.
   *
   * @default false
   */
  readonly extended?: FABVariants["extended"];
  /**
   * Pins the FAB to the screen (`fixed`) or to its parent (`absolute`). Both
   * are absolute positioning in React Native, inside the nearest parent.
   *
   * @default fixed
   */
  readonly position?: FABVariants["position"];
  /**
   * The corner, in logical directions.
   *
   * @default bottom-end
   */
  readonly placement?: FABVariants["placement"];
  /** Accepted so a call site ports from the web, and ignored: it is a breakpoint. */
  readonly hideFrom?: FABVariants["hideFrom"];
  /** The FAB is shown and cannot be pressed. */
  readonly disabled?: boolean;
  /** Classes added to the positioning wrapper, merged after the recipe's. */
  readonly className?: string;
  /** Runs when the FAB is pressed. In menu mode, a tap runs it and a long press opens the menu. */
  readonly onPress?: () => void;
}

/**
 * A FAB that runs an action, or a toggle when `pressed` or `defaultPressed` is
 * set.
 *
 * @public
 */
interface INativeFABButtonProps extends INativeFABBaseProps {
  /** Controlled toggle state, with `onPressedChange`. */
  readonly pressed?: boolean;
  /** Initial state of an uncontrolled toggle. */
  readonly defaultPressed?: boolean;
  /** Called with the new state when a toggle is pressed. */
  readonly onPressedChange?: (pressed: boolean) => void;
  /** Icon drawn while pressed. Without it the same icon is drawn. */
  readonly pressedIcon?: IconName;
  readonly actions?: never;
  readonly onAction?: never;
}

/**
 * A FAB with a menu. A tap runs `onPress` when given, and a long press opens the
 * menu. Without `onPress`, a tap opens the menu too.
 *
 * @public
 */
interface INativeFABMenuProps extends INativeFABBaseProps {
  /** The menu's entries. Their presence makes the FAB a menu button. */
  readonly actions: readonly INativeMenuAction[];
  /** Called with the `id` of the entry chosen. */
  readonly onAction?: (id: string) => void;
  readonly pressed?: never;
  readonly defaultPressed?: never;
  readonly onPressedChange?: never;
  readonly pressedIcon?: never;
}

/** @public */
type INativeFABProps = INativeFABButtonProps | INativeFABMenuProps;

export type {
  INativeFABBaseProps,
  INativeFABButtonProps,
  INativeFABMenuProps,
  INativeFABProps,
};
