import { paragraphStyles } from "@retrojb/ui-core";
import { type ReactElement } from "react";
import { Text } from "react-native";

import type { INativeParagraphProps } from "./types";

/**
 * A paragraph of running text on the shared `paragraphStyles` recipe.
 *
 * `measure` is accepted so a call site ports from the web, and does nothing:
 * the 65ch line-length cap is a browser class, and a phone's screen width
 * already sets the measure.
 *
 * @a11y Renders a `Text`, which VoiceOver and TalkBack read as text. React
 * Native scales it with the system text size (`allowFontScaling` defaults to
 * `true`), the counterpart of browser text zoom (1.4.4).
 *
 * @see packages/ui/src/components/typography/body/paragraph/ParagraphSpec.yaml
 *
 * @public
 */
const Paragraph = ({
  size,
  tone,
  measure,
  className,
  ...props
}: INativeParagraphProps): ReactElement => (
  <Text
    className={paragraphStyles({ size, tone, measure, className })}
    {...props}
  />
);

export { Paragraph };
