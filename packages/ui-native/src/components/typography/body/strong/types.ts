import type { TextProps } from "react-native";

/**
 * Props of the native `Strong`.
 *
 * @public
 */
interface INativeStrongProps extends Omit<TextProps, "className"> {
  /** Classes merged after the recipe's. */
  readonly className?: string;
}

export type { INativeStrongProps };
