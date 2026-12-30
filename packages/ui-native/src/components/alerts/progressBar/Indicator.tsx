import { type ReactElement, useEffect, useRef, useState } from "react";
import { Animated, Easing, View } from "react-native";

import { useReducedMotion } from "../../../hooks/useReducedMotion";

/** The segment's width as a share of the track, the same 40% as the web's `w-2/5`. */
const SEGMENT = 0.4;

/**
 * The indeterminate fill: a segment that slides across the track.
 *
 * Under Reduce Motion it does not move. It fills the track at half opacity
 * instead, so it still differs from an empty bar and from a full one (2.3.3).
 *
 * @internal
 */
const Indicator = ({
  className,
}: {
  readonly className: string;
}): ReactElement => {
  const reduced = useReducedMotion();
  const [width, setWidth] = useState(0);
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (reduced || width === 0) return undefined;
    progress.setValue(0);
    const loop = Animated.loop(
      Animated.timing(progress, {
        toValue: 1,
        duration: 1800,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [reduced, width, progress]);

  return (
    <View
      className="absolute inset-0"
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
    >
      <Animated.View
        className={className}
        style={
          reduced
            ? { width: "100%", opacity: 0.5 }
            : {
                transform: [
                  {
                    translateX: progress.interpolate({
                      inputRange: [0, 1],
                      outputRange: [-width * SEGMENT, width],
                    }),
                  },
                ],
              }
        }
      />
    </View>
  );
};

export { Indicator };
