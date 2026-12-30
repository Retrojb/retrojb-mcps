import {
  DropdownMenu,
  DropdownMenuItem,
  Host,
  Icon,
  RNHostView,
  Text as ComposeText,
} from "@expo/ui/jetpack-compose";
import { type ReactElement, useState } from "react";
import { Pressable, View } from "react-native";
import { useCSSVariable } from "uniwind";

import { haptic } from "../../../haptic";
import type { IFABMenuSurfaceProps } from "./menuTypes";

/**
 * The FAB's menu on Android: a controlled Compose `DropdownMenu` with a React
 * Native `Pressable` as the trigger inside `RNHostView`, so `onPress` runs the
 * main action and `onLongPress` opens the menu, as on iOS (research decision
 * 11). The drop-in `MenuView` cannot do this: its wrapper claims the gesture.
 *
 * The Compose menu has no checkmark in this form, so `checked` is not drawn, and
 * nested `actions` are flattened into the one list. Submenus and the check wait
 * on `DropdownMenuPopup`.
 *
 * Not run on a device: it type-checks and bundles, and the gesture routing from
 * `RNHostView` is as documented, not observed.
 *
 * @internal
 */
const FABMenu = ({
  label,
  actions,
  onAction,
  onPress,
  disabled,
  rootClassName,
  surfaceClassName,
  face,
}: IFABMenuSurfaceProps): ReactElement => {
  const [expanded, setExpanded] = useState(false);
  const danger = useCSSVariable("--color-danger");

  const flat = actions
    .flatMap((action) => (action.actions ? [...action.actions] : [action]))
    .filter((action) => action.hidden !== true);

  return (
    <View className={rootClassName}>
      <Host matchContents>
        <DropdownMenu
          expanded={expanded}
          onDismissRequest={() => setExpanded(false)}
        >
          <DropdownMenu.Trigger>
            <RNHostView matchContents>
              <Pressable
                accessibilityLabel={label}
                accessibilityRole="button"
                accessibilityState={{ disabled: disabled ?? false }}
                accessibilityActions={[
                  { name: "longpress", label: "Open menu" },
                ]}
                onAccessibilityAction={() => setExpanded(true)}
                disabled={disabled}
                className={surfaceClassName}
                onPress={() => {
                  if (onPress) {
                    haptic("light");
                    onPress();
                  } else setExpanded(true);
                }}
                onLongPress={() => {
                  haptic("medium");
                  setExpanded(true);
                }}
              >
                {face}
              </Pressable>
            </RNHostView>
          </DropdownMenu.Trigger>
          <DropdownMenu.Items>
            {flat.map((action) => (
              <DropdownMenuItem
                key={action.id}
                enabled={action.disabled !== true}
                {...(action.intent === "danger" && typeof danger === "string"
                  ? { elementColors: { textColor: danger } }
                  : {})}
                onClick={() => {
                  setExpanded(false);
                  onAction?.(action.id);
                }}
              >
                <DropdownMenuItem.Text>
                  <ComposeText>{action.label}</ComposeText>
                </DropdownMenuItem.Text>
                {action.icon !== undefined &&
                typeof action.icon !== "string" ? (
                  <DropdownMenuItem.LeadingIcon>
                    <Icon source={action.icon} size={24} />
                  </DropdownMenuItem.LeadingIcon>
                ) : null}
              </DropdownMenuItem>
            ))}
          </DropdownMenu.Items>
        </DropdownMenu>
      </Host>
    </View>
  );
};

export { FABMenu };
