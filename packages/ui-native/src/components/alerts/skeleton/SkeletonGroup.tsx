import { type ReactElement } from "react";
import { View } from "react-native";

import { skeletonStyles } from "./styles";
import type { INativeSkeletonGroupProps } from "./types";

/**
 * The loading region around skeletons. While `loading` it draws `placeholder`
 * and tells the screen reader "Loading" once; after, it draws `children`.
 *
 * @a11y A `View` that is one accessibility element while loading, named by
 * `label`, with `busy` in `accessibilityState`. The placeholders inside are
 * hidden. Android reads it as a polite live region, so the end of loading is
 * heard; iOS has no live regions. Not yet tested with VoiceOver or TalkBack.
 *
 * @see packages/ui/src/components/alerts/skeleton/SkeletonSpec.yaml
 *
 * @public
 */
const SkeletonGroup = ({
  loading = true,
  placeholder,
  children,
  label = "Loading",
  className,
  ...props
}: INativeSkeletonGroupProps): ReactElement => {
  const slots = skeletonStyles();

  return (
    <View
      {...(loading ? { accessible: true, accessibilityLabel: label } : {})}
      accessibilityState={{ busy: loading }}
      accessibilityLiveRegion="polite"
      className={slots.group({ class: className })}
      {...props}
    >
      {loading ? placeholder : children}
    </View>
  );
};

export { SkeletonGroup };
