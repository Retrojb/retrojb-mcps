import type { DynamicContainerVariants } from "@retrojb/ui-core";
import type { ReactNode } from "react";
import type { ViewProps } from "react-native";

/**
 * Props of the native `DynamicContainer`.
 *
 * @public
 */
interface INativeDynamicContainerProps
  extends Omit<ViewProps, "children" | "className">, DynamicContainerVariants {
  /** The items to lay out. */
  readonly children?: ReactNode;
  /** Classes added to the container, merged after the recipe's. */
  readonly className?: string;
}

export type { INativeDynamicContainerProps };
