import { buttonStyle, type ButtonVariants } from "@retrojb/ui/recipes";
import { type ReactElement, type ReactNode } from "react";
import { Pressable, Text, type PressableProps } from "react-native";

import { haptic } from "./haptic";
import { type HapticKind } from "./haptics";
import { splitTextClasses } from "./splitTextClasses";

/**
 * Props of the native `Button`.
 *
 * The variants come from `@retrojb/ui/recipes`, so a variant added to
 * `buttonStyle` appears here without an edit. `iconOnly` is left out: the
 * native icon story is not decided yet.
 *
 * @public
 */
export interface INativeButtonProps
  extends
    Omit<PressableProps, "children" | "className">,
    Omit<ButtonVariants, "iconOnly"> {
  /** The visible label. Required, as on the web `Button`. */
  readonly children: ReactNode;
  /** Classes added to the pressable surface, merged after the recipe's. */
  readonly className?: string;
  /**
   * The haptic played when a press completes, before `onPress` runs. `false`
   * turns it off. It plays on release, not on touch down, so starting a scroll
   * over a button does not buzz.
   *
   * @default light
   */
  readonly haptic?: HapticKind | false;
}

/**
 * A button for React Native, styled by the same `buttonStyle` recipe as the web
 * `Button`.
 *
 * @remarks
 * The recipe's text classes are moved onto the inner `Text`, because React
 * Native does not inherit them. Web-only classes in the recipe (`hover:`,
 * `focus-visible:`, `cursor-*`, `transition-*`) are left in place and are
 * expected to be ignored by Uniwind. `scripts/audit-classes.mjs` lists them.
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
 * @public
 */
export const Button = ({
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
