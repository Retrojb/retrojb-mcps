import type { TextProps } from "react-native";

/**
 * Props of the native `Emphasis`.
 *
 * @public
 */
interface INativeEmphasisProps extends Omit<TextProps, "className"> {
  /** Classes merged after the recipe's. */
  readonly className?: string;
}

export type { INativeEmphasisProps };
