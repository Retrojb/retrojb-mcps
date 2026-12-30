import type { ButtonVariants } from "@retrojb/ui-core";
import type { ReactNode } from "react";
import type { PressableProps } from "react-native";

import type { HapticKind } from "../../../haptics";

/**
 * Props of the native `Button`.
 *
 * The variants come from `@retrojb/ui-core`, so a variant added to
 * `buttonStyle` appears here without an edit. `iconOnly` is left out: the
 * native icon story is not decided yet.
 *
 * @public
 */
interface INativeButtonProps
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

export type { INativeButtonProps };
