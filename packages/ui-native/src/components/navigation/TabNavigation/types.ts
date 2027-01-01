import type { NativeTabs } from "expo-router/native-tabs";
import type { ComponentProps } from "react";

type IconProps = ComponentProps<typeof NativeTabs.Trigger.Icon>;

/*
 * `Icon`'s props are a union, and each member names only some of `sf`, `md`,
 * `drawable` and `src`, so the prop types are read off the members that have
 * them. Each is a name or a `{ default, selected }` pair; only the name is kept.
 */
type PropOf<P, K extends string> = P extends { [Q in K]?: infer V } ? V : never;

/** An SF Symbol name, as iOS draws it. */
export type TabSymbol = Extract<PropOf<IconProps, "sf">, string>;

/** A Material Symbol name, as Android draws it. */
export type TabMaterialSymbol = Extract<PropOf<IconProps, "md">, string>;

/**
 * One tab. `name` is the route it shows: the file name under the layout's
 * directory, without the extension (`index` for `index.tsx`).
 */
export interface ITabNavigationItem {
  /** The route file this tab shows, for example `index` or `settings`. */
  readonly name: string;
  /** The visible label under the icon. */
  readonly label: string;
  /** The icon: an SF Symbol on iOS and a Material Symbol on Android. */
  readonly icon: {
    readonly sf: TabSymbol;
    readonly md: TabMaterialSymbol;
  };
  /**
   * The icon while the tab is selected, when it differs from `icon`. iOS uses
   * it. Android needs `react-native-screens` 4.25 or later to draw it.
   */
  readonly selectedIcon?:
    | {
        readonly sf?: TabSymbol;
        readonly md?: TabMaterialSymbol;
      }
    | undefined;
  /** A badge on the icon, for example a count. */
  readonly badge?: string | undefined;
  /** Stops the tab being selected. */
  readonly disabled?: boolean | undefined;
  /** Leaves the tab out of the bar while keeping its route. */
  readonly hidden?: boolean | undefined;
  /** Spoken in place of the label, when the label alone is not enough. */
  readonly accessibilityLabel?: string | undefined;
}

export interface INativeTabNavigationProps {
  /** The tabs, in the order they appear. Every `name` needs a route file. */
  readonly tabs: readonly ITabNavigationItem[];
  /** Hides the whole bar, for a screen that needs the room. */
  readonly hidden?: boolean | undefined;
  /**
   * Lets the bar turn into a sidebar where the system shows one (iPad). It has
   * no effect on Android.
   */
  readonly sidebarAdaptable?: boolean | undefined;
  /**
   * Shrinks the bar while the content scrolls. Only iOS 26 and later.
   *
   * @default automatic
   */
  readonly minimizeBehavior?:
    "automatic" | "never" | "onScrollDown" | "onScrollUp" | undefined;
}
