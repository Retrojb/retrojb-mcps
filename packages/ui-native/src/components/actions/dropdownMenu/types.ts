import type { MenuAction } from "@expo/ui/community/menu";
import type { ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";

import type { ButtonVariants } from "@retrojb/ui-core";

import type { INativeButtonProps } from "../Button";

/**
 * The icon of a menu action: an SF Symbol name on iOS, or an image source such
 * as a `require()`d XML vector drawable on Android. Each platform ignores the
 * form that is not its own, so pass the one you have or both through
 * `Icon.select` from `@expo/ui`.
 *
 * @public
 */
type INativeMenuIcon = MenuAction["image"];

/**
 * One entry of a native menu. The menu is data, where the web `Menu` is
 * `MenuItem` children, because the system draws the popup and takes no React
 * children inside it.
 *
 * @public
 */
interface INativeMenuAction {
  /** What `onAction` receives when this entry is chosen. Unique within the menu. */
  readonly id: string;
  /** The visible label, and what VoiceOver and TalkBack read. */
  readonly label: string;
  /** An icon beside the label. See {@link INativeMenuIcon}. */
  readonly icon?: INativeMenuIcon;
  /**
   * `danger` draws the entry as destructive: red on iOS, and in the danger
   * colour on Android.
   *
   * @default default
   */
  readonly intent?: "default" | "danger";
  /** Shows a checkmark. Use it for a choice among several, as a select does. */
  readonly checked?: boolean;
  /** The entry is shown and cannot be chosen. */
  readonly disabled?: boolean;
  /** Leaves the entry out. */
  readonly hidden?: boolean;
  /**
   * Entries nested under this one. They open as a submenu, or, with `inline`,
   * as a section with this label as its heading on iOS.
   */
  readonly actions?: readonly INativeMenuAction[];
  /** With `actions`: draw them in the same list under a heading, not as a submenu. */
  readonly inline?: boolean;
}

/**
 * Props of the native `Menu`.
 *
 * @public
 */
interface INativeMenuProps {
  /** The entries, in order. */
  readonly actions: readonly INativeMenuAction[];
  /** Called with the `id` of the entry the person chose. */
  readonly onAction?: (id: string) => void;
  /** A heading at the top of the menu. iOS only. */
  readonly title?: string;
  /**
   * `true` opens the menu on a long press of the trigger instead of a tap.
   *
   * @default false
   */
  readonly openOnLongPress?: boolean;
  /** The trigger. A tap on it, or a long press, opens the menu. */
  readonly children: ReactNode;
  /** Style of the wrapper around the trigger. */
  readonly style?: StyleProp<ViewStyle>;
  /** Passed to the trigger wrapper for tests. */
  readonly testID?: string;
}

/**
 * Props of the native `DropdownMenu`: a `Button` that opens a `Menu`.
 *
 * @public
 */
interface INativeDropdownMenuProps
  extends
    Pick<INativeMenuProps, "actions" | "onAction" | "title" | "testID">,
    Pick<ButtonVariants, "intent" | "size"> {
  /** The button's label, and the menu's name for assistive technology. Required, as on the web. */
  readonly label: string;
  /** The button is shown and does not open the menu. */
  readonly disabled?: boolean;
  /** Classes added to the button, merged after the recipe's. */
  readonly className?: string;
  /**
   * A trigger of your own, in place of the `Button`. It opens the menu when
   * pressed, so it should not handle presses itself.
   */
  readonly trigger?: ReactNode;
  /** The `Button`'s other props, such as `haptic`. */
  readonly buttonProps?: Omit<
    INativeButtonProps,
    "children" | "className" | "disabled" | "intent" | "size" | "onPress"
  >;
}

export type {
  INativeDropdownMenuProps,
  INativeMenuAction,
  INativeMenuIcon,
  INativeMenuProps,
};
