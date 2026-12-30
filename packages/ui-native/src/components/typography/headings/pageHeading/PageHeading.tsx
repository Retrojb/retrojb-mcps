import { pageHeadingStyles } from "@retrojb/ui-core";
import { type ReactElement } from "react";

import { HeadingBase } from "../HeadingBase";
import type { INativePageHeadingProps } from "./types";

/**
 * Renders as a heading on the shared `pageHeadingStyles` recipe. `size` redraws it at
 * another heading role without changing what a screen reader announces.
 *
 * @a11y A `Text` with `role="heading"`. VoiceOver and TalkBack list it among
 * the screen's headings; neither announces a level, so `level` has no effect.
 *
 * @see packages/ui/src/components/typography/headings/pageHeading/PageHeadingSpec.yaml
 *
 * @public
 */
const PageHeading = ({
  size,
  className,
  ...props
}: INativePageHeadingProps): ReactElement => (
  <HeadingBase className={pageHeadingStyles({ size, className })} {...props} />
);

export { PageHeading };
