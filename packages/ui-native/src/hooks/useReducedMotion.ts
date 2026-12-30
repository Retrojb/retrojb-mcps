import { useEffect, useState } from "react";
import { AccessibilityInfo } from "react-native";

/**
 * Whether the person asked the system to reduce motion: Reduce Motion on iOS,
 * and "Remove animations" on Android. The counterpart of the web's
 * `prefers-reduced-motion` (2.3.3).
 *
 * `false` until the first answer arrives, so an animation can start for a frame
 * before it is switched off. It follows the setting while the app runs.
 *
 * @public
 */
const useReducedMotion = (): boolean => {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    let active = true;
    void AccessibilityInfo.isReduceMotionEnabled().then((value) => {
      if (active) setReduced(value);
    });
    const subscription = AccessibilityInfo.addEventListener(
      "reduceMotionChanged",
      setReduced,
    );
    return () => {
      active = false;
      subscription.remove();
    };
  }, []);

  return reduced;
};

export { useReducedMotion };
