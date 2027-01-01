import { NativeTabs } from "expo-router/native-tabs";
import { type ReactElement } from "react";
import { useCSSVariable } from "uniwind";

import type { INativeTabNavigationProps } from "./types";

/**
 * The bottom tab bar of an app: the system's own tab bar, with a route behind
 * each tab. Put it in a layout file (`app/_layout.tsx`) and add one route file
 * per tab.
 *
 * It is `expo-router`'s `NativeTabs`, so UIKit draws the bar on iOS (Liquid
 * Glass on iOS 26 and later) and Material's navigation bar on Android. This
 * component only passes the colours from the design tokens, and takes the tabs
 * as data because `NativeTabs` reads its `Trigger` children directly and would
 * not see one wrapped in a component of ours.
 *
 * Colours: the selected tab is `--color-accent-text`, the others
 * `--color-foreground-muted`. On iOS 26 the system draws the bar background and
 * ignores `--color-surface-base`.
 */
const TabNavigation = ({
  tabs,
  hidden,
  sidebarAdaptable,
  minimizeBehavior,
}: INativeTabNavigationProps): ReactElement => {
  const selected = useCSSVariable("--color-accent-text");
  const muted = useCSSVariable("--color-foreground-muted");
  const background = useCSSVariable("--color-surface-base");
  const selectedColor = typeof selected === "string" ? selected : undefined;
  const mutedColor = typeof muted === "string" ? muted : undefined;
  const backgroundColor =
    typeof background === "string" ? background : undefined;

  return (
    <NativeTabs
      {...(selectedColor ? { tintColor: selectedColor } : {})}
      {...(backgroundColor ? { backgroundColor } : {})}
      iconColor={{
        ...(mutedColor ? { default: mutedColor } : {}),
        ...(selectedColor ? { selected: selectedColor } : {}),
      }}
      labelStyle={{
        default: mutedColor ? { color: mutedColor } : {},
        selected: selectedColor ? { color: selectedColor } : {},
      }}
      {...(hidden === undefined ? {} : { hidden })}
      {...(sidebarAdaptable === undefined ? {} : { sidebarAdaptable })}
      {...(minimizeBehavior === undefined ? {} : { minimizeBehavior })}
    >
      {tabs.map((tab) => (
        <NativeTabs.Trigger
          key={tab.name}
          name={tab.name}
          {...(tab.disabled === undefined ? {} : { disabled: tab.disabled })}
          {...(tab.hidden === undefined ? {} : { hidden: tab.hidden })}
          {...(tab.accessibilityLabel
            ? { tabBarItemAccessibilityLabel: tab.accessibilityLabel }
            : {})}
        >
          <NativeTabs.Trigger.Label>{tab.label}</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            sf={
              tab.selectedIcon?.sf
                ? { default: tab.icon.sf, selected: tab.selectedIcon.sf }
                : tab.icon.sf
            }
            md={
              tab.selectedIcon?.md
                ? { default: tab.icon.md, selected: tab.selectedIcon.md }
                : tab.icon.md
            }
          />
          {tab.badge ? (
            <NativeTabs.Trigger.Badge>{tab.badge}</NativeTabs.Trigger.Badge>
          ) : null}
        </NativeTabs.Trigger>
      ))}
    </NativeTabs>
  );
};

export { TabNavigation };
