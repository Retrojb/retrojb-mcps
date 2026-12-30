import { productHeadingStyles } from "@retrojb/ui-core";
import { type ReactElement } from "react";

import { HeadingBase } from "../HeadingBase";
import type { INativeProductHeadingProps } from "./types";

/**
 * Renders as a heading on the shared `productHeadingStyles` recipe. `size` redraws it at
 * another heading role without changing what a screen reader announces.
 *
 * @a11y A `Text` with `role="heading"`. VoiceOver and TalkBack list it among
 * the screen's headings; neither announces a level, so `level` has no effect.
 *
 * @see packages/ui/src/components/typography/headings/productHeading/ProductHeadingSpec.yaml
 *
 * @public
 */
const ProductHeading = ({
  size,
  className,
  ...props
}: INativeProductHeadingProps): ReactElement => (
  <HeadingBase
    className={productHeadingStyles({ size, className })}
    {...props}
  />
);

export { ProductHeading };
