import { sectionHeadingStyles } from "@retrojb/ui-core";
import { type ReactElement } from "react";

import { HeadingBase } from "../HeadingBase";
import type { INativeSectionHeadingProps } from "./types";

/**
 * Renders as a heading on the shared `sectionHeadingStyles` recipe. `size` redraws it at
 * another heading role without changing what a screen reader announces.
 *
 * @a11y A `Text` with `role="heading"`. VoiceOver and TalkBack list it among
 * the screen's headings; neither announces a level, so `level` has no effect.
 *
 * @see packages/ui/src/components/typography/headings/sectionHeading/SectionHeadingSpec.yaml
 *
 * @public
 */
const SectionHeading = ({
  size,
  className,
  ...props
}: INativeSectionHeadingProps): ReactElement => (
  <HeadingBase
    className={sectionHeadingStyles({ size, className })}
    {...props}
  />
);

export { SectionHeading };
