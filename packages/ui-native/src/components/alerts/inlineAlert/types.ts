import type { AlertLiveness, InlineAlertVariants } from "@retrojb/ui-core";
import type { ReactNode } from "react";
import type { ViewProps } from "react-native";

/**
 * Props of the native `InlineAlert`.
 *
 * @public
 */
interface INativeInlineAlertProps
  extends Omit<ViewProps, "children" | "className">, InlineAlertVariants {
  /** The message. Text, or your own elements. Leave it out to render nothing. */
  readonly children?: ReactNode;
  /** The word naming the tone. Defaults to Note, Success, Caution or Error. */
  readonly label?: string;
  /**
   * How the message is announced when it changes: `polite` waits for the screen
   * reader to finish, `assertive` interrupts it, `off` says nothing.
   *
   * @default off
   */
  readonly live?: AlertLiveness;
  /** Draws a dismiss button, and calls this when it is pressed. */
  readonly onDismiss?: () => void;
  /**
   * The dismiss button's accessible name.
   *
   * @default Dismiss
   */
  readonly dismissLabel?: string;
  /** Classes added to the box, merged after the recipe's. */
  readonly className?: string;
  /** Classes added to the live-region wrapper. */
  readonly rootClassName?: string;
}

export type { INativeInlineAlertProps };
