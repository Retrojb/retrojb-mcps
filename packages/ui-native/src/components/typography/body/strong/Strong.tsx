import { strongStyles } from "@retrojb/ui-core";
import { type ReactElement } from "react";
import { Text } from "react-native";

import type { INativeStrongProps } from "./types";

/**
 * Text of strong importance, in bold. Put it inside a `Paragraph` or another
 * `Text` so it inherits colour, size and family.
 *
 * @a11y A nested `Text`. Bold is not announced by VoiceOver or TalkBack, so
 * importance is carried by weight alone and the surrounding words must still
 * make sense without it (1.4.1).
 *
 * @see packages/ui/src/components/typography/body/strong/StrongSpec.yaml
 *
 * @public
 */
const Strong = ({ className, ...props }: INativeStrongProps): ReactElement => (
  <Text className={strongStyles({ className })} {...props} />
);

export { Strong };
