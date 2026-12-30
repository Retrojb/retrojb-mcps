import type { HeadingLevel, HeadingVariants } from "@retrojb/ui-core";
import type { TextProps } from "react-native";

/**
 * The props every named native heading shares.
 *
 * @public
 */
interface INativeHeadingProps
  extends Omit<TextProps, "className">, HeadingVariants {
  /** Classes merged after the recipe's. */
  readonly className?: string;
  /**
   * The outline depth the web component renders as `<h1>` to `<h6>`.
   *
   * Accepted so a call site ports from the web, and ignored: React Native's
   * `heading` role has no level, and neither VoiceOver nor TalkBack announces
   * one.
   */
  readonly level?: HeadingLevel;
}

export type { INativeHeadingProps };
