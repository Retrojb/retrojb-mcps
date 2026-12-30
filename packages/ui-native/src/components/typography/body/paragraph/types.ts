import type { ParagraphVariants } from "@retrojb/ui-core";
import type { TextProps } from "react-native";

/**
 * Props of the native `Paragraph`.
 *
 * The variants are the web `Paragraph`'s, taken from the shared recipe in
 * `@retrojb/ui-core`, so a variant added there appears here without an edit.
 *
 * @public
 */
interface INativeParagraphProps
  extends Omit<TextProps, "className">, ParagraphVariants {
  /** Classes merged after the recipe's. */
  readonly className?: string;
}

export type { INativeParagraphProps };
