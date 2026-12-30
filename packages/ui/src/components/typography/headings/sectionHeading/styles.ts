/*
 * `SectionHeading`'s style function: the shared heading recipe in `../styles.ts` with
 * `size` defaulting to `"heading-md"`.
 *
 * Exported for markup this package does not own — a router's link styled as a
 * heading-sized title, a `<legend>` that has to match the headings around it —
 * and callable from a server component. Pass `size` to draw at another heading
 * role.
 */
import { sectionHeadingStyles as sectionHeadingCoreStyles } from "@retrojb/ui-core";
import { tv, type VariantProps } from "../../../../lib/tv";
import { HEADING_WEB_CLASSES } from "../styles";

const sectionHeadingStyles = tv({
  extend: sectionHeadingCoreStyles,
  base: HEADING_WEB_CLASSES,
});

export { sectionHeadingStyles };
export type SectionHeadingVariants = VariantProps<typeof sectionHeadingStyles>;
