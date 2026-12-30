import { subHeadingStyles } from "@retrojb/ui-core";
import { type ReactElement } from "react";

import { HeadingBase } from "../HeadingBase";
import type { INativeSubHeadingProps } from "./types";

/**
 * Renders as a heading on the shared `subHeadingStyles` recipe. `size` redraws it at
 * another heading role without changing what a screen reader announces.
 *
 * @a11y A `Text` with `role="heading"`. VoiceOver and TalkBack list it among
 * the screen's headings; neither announces a level, so `level` has no effect.
 *
 * @see packages/ui/src/components/typography/headings/subHeading/SubHeadingSpec.yaml
 *
 * @public
 */
const SubHeading = ({
  size,
  className,
  ...props
}: INativeSubHeadingProps): ReactElement => (
  <HeadingBase className={subHeadingStyles({ size, className })} {...props} />
);

export { SubHeading };
