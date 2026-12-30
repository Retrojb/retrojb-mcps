import { type ReactElement, type ReactNode, useEffect, useRef } from "react";
import { Animated, Easing, type StyleProp, type ViewStyle } from "react-native";

import { useReducedMotion } from "../../../hooks/useReducedMotion";

/**
 * Fades its child between full and 55% opacity, forever. Still under Reduce
 * Motion (2.3.3).
 *
 * @internal
 */
const Pulse = ({
  className,
  style,
}: {
  readonly className: string;
  readonly style?: StyleProp<ViewStyle>;
  readonly children?: ReactNode;
}): ReactElement => {
  const reduced = useReducedMotion();
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (reduced) {
      opacity.setValue(1);
      return undefined;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.55,
          duration: 900,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 900,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [reduced, opacity]);

  return (
    <Animated.View
      aria-hidden
      className={className}
      style={[{ opacity }, style]}
    />
  );
};

export { Pulse };
