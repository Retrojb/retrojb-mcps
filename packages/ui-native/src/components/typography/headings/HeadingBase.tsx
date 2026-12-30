import { type ReactElement } from "react";
import { Text } from "react-native";

import type { INativeHeadingProps } from "./types";

/**
 * Internal. Renders a `Text` with `role="heading"`, so VoiceOver's heading
 * rotor and TalkBack's heading navigation find it.
 *
 * `level` is dropped here, once, because the platforms have no heading level.
 * Each named heading is a style function and a call on top of this.
 *
 * @internal
 */
const HeadingBase = ({
  level: _level,
  ...props
}: Omit<INativeHeadingProps, "size">): ReactElement => (
  <Text role="heading" {...props} />
);

export { HeadingBase };
