import { paragraphStyles, type ParagraphVariants } from "@retrojb/ui/recipes";
import { type ReactElement } from "react";
import { Text, type TextProps } from "react-native";

/**
 * Props of the native `Paragraph`.
 *
 * @public
 */
export interface INativeParagraphProps
  extends Omit<TextProps, "className">, ParagraphVariants {
  /** Classes merged after the recipe's. */
  readonly className?: string;
}

/**
 * Body text on the shared `paragraphStyles` recipe.
 *
 * @a11y Renders a `Text`. No role is needed, since text is read as text.
 *
 * @public
 */
export const Paragraph = ({
  className,
  size,
  tone,
  measure,
  ...props
}: INativeParagraphProps): ReactElement => (
  <Text
    className={paragraphStyles({ size, tone, measure, className })}
    {...props}
  />
);
