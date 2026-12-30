import { titleHeadingStyles } from "@retrojb/ui-core";
import { type ReactElement } from "react";

import { HeadingBase } from "../HeadingBase";
import type { INativeTitleHeadingProps } from "./types";

/**
 * Renders as a heading on the shared `titleHeadingStyles` recipe. `size` redraws it at
 * another heading role without changing what a screen reader announces.
 *
 * @a11y A `Text` with `role="heading"`. VoiceOver and TalkBack list it among
 * the screen's headings; neither announces a level, so `level` has no effect.
 *
 * @see packages/ui/src/components/typography/headings/titleHeading/TitleHeadingSpec.yaml
 *
 * @public
 */
const TitleHeading = ({
  size,
  className,
  ...props
}: INativeTitleHeadingProps): ReactElement => (
  <HeadingBase className={titleHeadingStyles({ size, className })} {...props} />
);

export { TitleHeading };
