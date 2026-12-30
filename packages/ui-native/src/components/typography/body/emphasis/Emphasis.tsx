import { emphasisStyles } from "@retrojb/ui-core";
import { type ReactElement } from "react";
import { Text } from "react-native";

import type { INativeEmphasisProps } from "./types";

/**
 * Emphasised text, slanted. Put it inside a `Paragraph` or another `Text`: a
 * nested `Text` inherits the parent's colour, size and family, which is what the
 * recipe relies on.
 *
 * @a11y A nested `Text`. Neither VoiceOver nor TalkBack announces slant, so the
 * emphasis is visual only, the same as the web `<em>` in most screen readers.
 *
 * @see packages/ui/src/components/typography/body/emphasis/EmphasisSpec.yaml
 *
 * @public
 */
const Emphasis = ({
  className,
  ...props
}: INativeEmphasisProps): ReactElement => (
  <Text className={emphasisStyles({ className })} {...props} />
);

export { Emphasis };
