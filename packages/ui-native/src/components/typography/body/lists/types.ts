import type { ListVariants } from "@retrojb/ui-core";
import type { ReactNode } from "react";
import type { TextProps, ViewProps } from "react-native";

/**
 * Props of the native `List`.
 *
 * @public
 */
interface INativeListProps
  extends Omit<ViewProps, "className">, Omit<ListVariants, "ordered"> {
  /** `true` numbers the items; `false` gives each a bullet. */
  readonly ordered?: boolean;
  /** `ListItem`s, and nothing else. */
  readonly children: ReactNode;
  /** Classes merged after the recipe's. */
  readonly className?: string;
}

/**
 * Props of the native `ListItem`.
 *
 * @public
 */
interface INativeListItemProps extends Omit<TextProps, "className"> {
  /** The item's text, and optionally a nested `List` after it. */
  readonly children?: ReactNode;
  /** Classes merged after the recipe's. */
  readonly className?: string;
}

export type { INativeListItemProps, INativeListProps };
