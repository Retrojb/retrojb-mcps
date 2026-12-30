import { MenuView } from "@expo/ui/community/menu";
import { type ReactElement } from "react";

import { toMenuActions } from "./toMenuActions";
import type { INativeMenuProps } from "./types";

/**
 * A menu that opens from a trigger, drawn by the operating system: a SwiftUI
 * `Menu` on iOS and a Compose `DropdownMenu` on Android, through Expo UI's
 * `MenuView`.
 *
 * @remarks
 * ### Why the entries are data
 *
 * The web `Menu` is `MenuItem` children. The system draws this popup and takes
 * no React children inside it, so the entries are an `actions` array and one
 * `onAction` receives the `id` of the one chosen.
 *
 * ### What this library cannot style
 *
 * iOS draws the popup, and ignores item colour, background, radius and font.
 * Android takes more (`cornerRadius`, `shadowElevation`, per-item colours), but
 * `MenuView` does not expose them yet. So the popup follows the system look.
 *
 * @a11y The system menu. VoiceOver and TalkBack read each entry's label, and the
 * checked and disabled state. Not yet tested with either.
 *
 * @see packages/ui/src/components/actions/dropdownMenu/MenuSpec.yaml
 *
 * @public
 */
const Menu = ({
  actions,
  onAction,
  title,
  openOnLongPress = false,
  children,
  style,
  testID,
}: INativeMenuProps): ReactElement => (
  <MenuView
    actions={toMenuActions(actions)}
    shouldOpenOnLongPress={openOnLongPress}
    onPressAction={({ nativeEvent }) => onAction?.(nativeEvent.event)}
    {...(title === undefined ? {} : { title })}
    {...(style === undefined ? {} : { style })}
    {...(testID === undefined ? {} : { testID })}
  >
    {children}
  </MenuView>
);

export { Menu };
