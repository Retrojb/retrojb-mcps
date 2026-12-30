import { type ReactElement } from "react";
import { View } from "react-native";

import { Menu } from "../dropdownMenu";
import type { IFABMenuSurfaceProps } from "./menuTypes";

/**
 * The FAB's menu on a platform with no file of its own: `Menu`'s `MenuView`,
 * where a tap opens the menu. `FABMenu.ios.tsx` and `FABMenu.android.tsx` give
 * iOS and Android the tap-runs-the-action and long-press-opens-the-menu
 * behaviour, so this is the fallback and the file TypeScript resolves.
 *
 * @internal
 */
const FABMenu = ({
  label,
  actions,
  onAction,
  disabled,
  rootClassName,
  surfaceClassName,
  face,
}: IFABMenuSurfaceProps): ReactElement => (
  <Menu actions={disabled ? [] : actions} {...(onAction ? { onAction } : {})}>
    <View
      accessible
      accessibilityRole="button"
      accessibilityLabel={label}
      className={`${rootClassName} ${surfaceClassName}`}
    >
      {face}
    </View>
  </Menu>
);

export { FABMenu };
