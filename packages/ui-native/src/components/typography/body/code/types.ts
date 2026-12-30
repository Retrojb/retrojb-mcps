import type { ReactNode } from "react";
import type { ScrollViewProps, TextProps } from "react-native";

/**
 * Props of the native `Code`.
 *
 * @public
 */
interface INativeCodeProps extends Omit<TextProps, "className"> {
  /** The code. */
  readonly children?: ReactNode;
  /** Classes merged after the recipe's. */
  readonly className?: string;
}

/**
 * Props of the native `CodeBlock`.
 *
 * @public
 */
interface INativeCodeBlockProps extends Omit<
  ScrollViewProps,
  "children" | "className" | "horizontal"
> {
  /** What the block is, announced by the screen reader. Required, as on the web. */
  readonly label: string;
  /** The code. */
  readonly children?: ReactNode;
  /** Classes added to the scroller, merged after the recipe's. */
  readonly className?: string;
  /** Classes added to the code text. */
  readonly codeClassName?: string;
}

export type { INativeCodeBlockProps, INativeCodeProps };
