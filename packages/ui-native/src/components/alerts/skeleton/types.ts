import type { SkeletonVariants } from "@retrojb/ui-core";
import type { ReactNode } from "react";
import type { ViewProps } from "react-native";

/**
 * Props of the native `Skeleton`.
 *
 * @public
 */
interface INativeSkeletonProps
  extends Omit<ViewProps, "children" | "className">, SkeletonVariants {
  /**
   * How many lines a `text` placeholder draws. The last one is shorter.
   *
   * @default 3
   */
  readonly lines?: number;
  /** Classes added to the shape, or to the stack of lines. */
  readonly className?: string;
}

/**
 * Props of the native `SkeletonGroup`.
 *
 * @public
 */
interface INativeSkeletonGroupProps extends Omit<ViewProps, "className"> {
  /**
   * Whether the content is still loading.
   *
   * @default true
   */
  readonly loading?: boolean;
  /** What to draw while loading. */
  readonly placeholder?: ReactNode;
  /** The real content, drawn when loading is over. */
  readonly children?: ReactNode;
  /**
   * What the screen reader says while loading.
   *
   * @default Loading
   */
  readonly label?: string;
  /** Classes added to the group. */
  readonly className?: string;
}

export type { INativeSkeletonGroupProps, INativeSkeletonProps };
