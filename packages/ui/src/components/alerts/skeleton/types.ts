import type { ComponentPropsWithRef, ReactNode } from "react";

import type { SkeletonVariants } from "./styles";

/**
 * The props of `Skeleton`: one placeholder shape.
 *
 * @public
 */
interface ISkeletonProps
  extends Omit<ComponentPropsWithRef<"div">, "children">, SkeletonVariants {
  /**
   * The shape to stand in for. `rect` for a card, image or chart, `circle`
   * for an `Avatar`, `text` for lines of body text.
   *
   * @default rect
   */
  readonly shape?: SkeletonVariants["shape"];

  /**
   * The size of a `circle`, matching `Avatar`: 40px (`sm`), 56px (`md`) or
   * 72px (`lg`). Ignored by the other shapes, which take their size from
   * `className` or `style`.
   *
   * @default md
   */
  readonly size?: SkeletonVariants["size"];

  /**
   * How many lines a `text` placeholder draws. The last one is shorter.
   * Ignored by the other shapes.
   *
   * @default 3
   */
  readonly lines?: number;
}

/**
 * The props of `SkeletonGroup`: the region that is loading, and what it
 * shows meanwhile.
 *
 * @public
 */
interface ISkeletonGroupProps extends ComponentPropsWithRef<"div"> {
  /**
   * Whether the content is still loading. While `true` the group shows
   * `placeholder`, sets `aria-busy` and announces `label`; when it turns
   * `false` it shows `children`.
   *
   * @default true
   */
  readonly loading?: boolean;

  /**
   * The placeholders to show while loading, as `Skeleton` elements laid out
   * like the content they stand in for.
   */
  readonly placeholder?: ReactNode;

  /** The content, shown once `loading` is `false`. */
  readonly children?: ReactNode;

  /**
   * What a screen reader is told while loading, in a polite status message.
   * Override it to name what is loading ("Loading orders") or to translate
   * it.
   *
   * @default Loading
   */
  readonly label?: string;
}

export type { ISkeletonGroupProps, ISkeletonProps };
