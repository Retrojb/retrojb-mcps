import type { MenuAction } from "@expo/ui/community/menu";
import { Host, RNHostView } from "@expo/ui/swift-ui";
import { Button, Menu, Section, Toggle } from "@expo/ui/swift-ui";
import { disabled as disabledModifier } from "@expo/ui/swift-ui/modifiers";
import { type ReactElement, type ReactNode } from "react";
import { View } from "react-native";

import { haptic } from "../../../haptic";
import type { INativeMenuAction } from "../dropdownMenu";
import type { IFABMenuSurfaceProps } from "./menuTypes";

/** The SF Symbol names, which `@expo/ui` types but does not export on their own. */
type SFSymbol = Extract<NonNullable<MenuAction["image"]>, string>;

/** SF Symbol names only: an Android image source has nothing to draw here. */
const symbol = (action: INativeMenuAction): { systemImage?: SFSymbol } =>
  typeof action.icon === "string"
    ? { systemImage: action.icon as SFSymbol }
    : {};

const renderActions = (
  actions: readonly INativeMenuAction[],
  onAction: ((id: string) => void) | undefined,
): ReactNode[] =>
  actions
    .filter((action) => action.hidden !== true)
    .map((action) => {
      const modifiers = action.disabled ? [disabledModifier(true)] : undefined;
      if (action.actions !== undefined && action.actions.length > 0) {
        const children = renderActions(action.actions, onAction);
        return action.inline ? (
          <Section key={action.id} title={action.label}>
            {children}
          </Section>
        ) : (
          <Menu key={action.id} label={action.label} {...symbol(action)}>
            {children}
          </Menu>
        );
      }
      if (action.checked !== undefined) {
        return (
          <Toggle
            key={action.id}
            label={action.label}
            isOn={action.checked}
            onIsOnChange={() => onAction?.(action.id)}
            {...(modifiers ? { modifiers } : {})}
            {...symbol(action)}
          />
        );
      }
      return (
        <Button
          key={action.id}
          label={action.label}
          {...(action.intent === "danger"
            ? { role: "destructive" as const }
            : {})}
          onPress={() => onAction?.(action.id)}
          {...(modifiers ? { modifiers } : {})}
          {...symbol(action)}
        />
      );
    });

/**
 * The FAB's menu on iOS: a SwiftUI `Menu` with `onPrimaryAction`, so a tap runs
 * the main action and a long press opens the menu (research decision 9). With
 * no `onPress` there is no primary action and a tap opens the menu.
 *
 * The button is a React Native view hosted inside the `Menu`'s label, so the
 * recipe still draws it. SwiftUI owns the press, which means the button's own
 * pressed fill does not show.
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
}: IFABMenuSurfaceProps): ReactElement => (
  <View className={rootClassName}>
    <Host matchContents>
      <Menu
        label={
          <RNHostView matchContents>
            <View
              accessible
              accessibilityRole="button"
              accessibilityLabel={label}
              accessibilityState={{ disabled: disabled ?? false }}
              className={surfaceClassName}
            >
              {face}
            </View>
          </RNHostView>
        }
        {...(onPress
          ? {
              onPrimaryAction: () => {
                haptic("light");
                onPress();
              },
            }
          : {})}
        {...(disabled ? { modifiers: [disabledModifier(true)] } : {})}
      >
        {renderActions(actions, onAction)}
      </Menu>
    </Host>
  </View>
);

export { FABMenu };
