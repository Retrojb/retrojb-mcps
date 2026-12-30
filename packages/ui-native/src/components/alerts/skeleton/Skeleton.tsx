import { type ReactElement } from "react";
import { View } from "react-native";

import { Pulse } from "./Pulse";
import { skeletonStyles } from "./styles";
import type { INativeSkeletonProps } from "./types";

/**
 * A placeholder for content that is loading: a rectangle, a circle, or lines of
 * text, on the shared `skeletonStyles` recipe with a native layer.
 *
 * @remarks
 * The web sweeps a gradient across the shape. Here the shape pulses its opacity,
 * because React Native has no CSS gradient or keyframes. Under Reduce Motion it
 * is a still fill.
 *
 * @a11y Hidden from VoiceOver and TalkBack, as on the web: a placeholder stands
 * for no content. Put it in a `SkeletonGroup`, which says "Loading" once.
 *
 * @see packages/ui/src/components/alerts/skeleton/SkeletonSpec.yaml
 *
 * @public
 */
const Skeleton = ({
  shape,
  size,
  lines = 3,
  className,
  ...props
}: INativeSkeletonProps): ReactElement => {
  const slots = skeletonStyles({ shape, size });

  if (shape === "text") {
    const count = Math.max(1, Math.floor(lines));
    return (
      <View
        aria-hidden
        className={slots.lines({ class: className })}
        {...props}
      >
        {Array.from({ length: count }, (_, index) => (
          <Pulse
            key={index}
            // The web's `last:w-3/5`: React Native has no `:last-child`.
            className={slots.shape({
              class: index === count - 1 && count > 1 ? "w-3/5" : undefined,
            })}
          />
        ))}
      </View>
    );
  }

  return (
    <View aria-hidden {...props}>
      <Pulse className={slots.shape({ class: className })} />
    </View>
  );
};

export { Skeleton };
