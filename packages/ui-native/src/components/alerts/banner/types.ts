import type { AlertLiveness, BannerVariants } from "@retrojb/ui-core";
import type { ReactNode } from "react";
import type { ViewProps } from "react-native";

/**
 * Props of the native `Banner`.
 *
 * @public
 */
interface INativeBannerProps
  extends Omit<ViewProps, "children" | "className">, BannerVariants {
  /** The heading. A string here, because the screen reader reads it with the tone word. */
  readonly title: string;
  /** The body, collapsed under the heading until it is opened. */
  readonly children?: ReactNode;
  /**
   * How the banner is announced when it appears.
   *
   * @default off
   */
  readonly live?: AlertLiveness;
  /**
   * Draws a dismiss button.
   *
   * @default true
   */
  readonly dismissible?: boolean;
  /** Controlled open state, with `onOpenChange`. */
  readonly open?: boolean;
  /**
   * Initial state of an uncontrolled banner.
   *
   * @default true
   */
  readonly defaultOpen?: boolean;
  /** Called with `false` when the dismiss button is pressed. */
  readonly onOpenChange?: (open: boolean) => void;
  /**
   * Starts with the body open.
   *
   * @default false
   */
  readonly defaultExpanded?: boolean;
  /**
   * The dismiss button's accessible name.
   *
   * @default Dismiss
   */
  readonly dismissLabel?: string;
  /** The word for the tone. Defaults to Note, Success, Caution or Error. */
  readonly toneLabel?: string;
  /** Classes added to the banner, merged after the recipe's. */
  readonly className?: string;
}

export type { INativeBannerProps };
