/*
 * `PageHeading`'s style function: the shared heading recipe in `../styles.ts` with
 * `size` defaulting to `"heading-xl"`.
 *
 * Exported for markup this package does not own — a router's link styled as a
 * heading-sized title, a `<legend>` that has to match the headings around it —
 * and callable from a server component. Pass `size` to draw at another heading
 * role.
 */
import { pageHeadingStyles as pageHeadingCoreStyles } from "@retrojb/ui-core";
import { tv, type VariantProps } from "../../../../lib/tv";
import { HEADING_WEB_CLASSES } from "../styles";

const pageHeadingStyles = tv({
  extend: pageHeadingCoreStyles,
  base: HEADING_WEB_CLASSES,
});

export { pageHeadingStyles };
export type PageHeadingVariants = VariantProps<typeof pageHeadingStyles>;
