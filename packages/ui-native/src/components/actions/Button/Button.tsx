import { buttonStyle } from "@retrojb/ui-core";
import { type ReactElement } from "react";
import { Pressable, Text } from "react-native";

import { haptic } from "../../../haptic";
import { splitTextClasses } from "../../../splitTextClasses";
import type { INativeButtonProps } from "./types";

/**
 * Extra touch area for the sizes shorter than the platforms' minimum targets:
 * 44 pt on iOS and 48 dp on Android. `sm` is 32 and `md` is 40, so they gain
 * 8 and 4 on each edge. It widens the area that takes a press, not the look.
 * `lg` is 48 already. The recipe's heights stay equal to the web's.
 */
const HIT_SLOP = {
  sm: { top: 8, bottom: 8 },
  md: { top: 4, bottom: 4 },
  lg: undefined,
} as const;

/**
 * A button for React Native, styled by the shared `buttonStyle` recipe in
 * `@retrojb/ui-core`.
 *
 * @remarks
 * The recipe's text classes are moved onto the inner `Text`, because React
 * Native does not inherit them. The core recipe holds no browser-only class
 * (`hover:`, `focus-visible:`, `cursor-*`, `transition-*`), which the web
 * `styles.ts` adds, so nothing here depends on Uniwind ignoring one.
 *
 * Pressed feedback comes from the recipe's `active:` classes, which Uniwind
 * applies while the `Pressable` is pressed. A haptic plays on each completed
 * press (see `haptic`).
 *
 * @a11y Renders a `Pressable` with `accessibilityRole="button"`. The accessible
 * name is the label text. `disabled` is mirrored into `accessibilityState`.
 * Target height is 32, 40 or 48 from `--control-height-*`. Not yet tested with
 * VoiceOver or TalkBack.
 *
 * @see packages/ui/src/components/actions/Button/ButtonSpec.yaml
 *
 * @public
 */
const Button = ({
  children,
  className,
  intent,
  size,
  fullWidth,
  elevated,
  disabled,
  accessibilityState,
  haptic: hapticKind = "light",
  onPress,
  ...props
}: INativeButtonProps): ReactElement => {
  const { box, text } = splitTextClasses(
    buttonStyle({ intent, size, fullWidth, elevated, className }),
  );

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{
        ...accessibilityState,
        disabled: disabled ?? false,
      }}
      disabled={disabled}
      {...(HIT_SLOP[size ?? "md"] ? { hitSlop: HIT_SLOP[size ?? "md"] } : {})}
      className={box}
      onPress={(event) => {
        if (hapticKind !== false) haptic(hapticKind);
        onPress?.(event);
      }}
      {...props}
    >
      <Text className={text}>{children}</Text>
    </Pressable>
  );
};

export { Button };
