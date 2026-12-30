import type { ToastAlertVariants, ToastRegionVariants } from "@retrojb/ui-core";
import type { ReactNode } from "react";
import type { ViewProps } from "react-native";

/**
 * Props of the native `ToastRegion`.
 *
 * @public
 */
interface INativeToastRegionProps
  extends Omit<ViewProps, "children" | "className">, ToastRegionVariants {
  /** The toasts, appended in the order they arrive. */
  readonly children?: ReactNode;
  /** The region's accessible name. Required, as on the web. */
  readonly label: string;
  /**
   * How a toast is announced when it is added.
   *
   * @default polite
   */
  readonly live?: "polite" | "assertive";
  /** Classes added to the region. */
  readonly className?: string;
}

/**
 * Props of the native `ToastAlert`.
 *
 * @public
 */
interface INativeToastAlertProps
  extends Omit<ViewProps, "children" | "className">, ToastAlertVariants {
  /** The message. Text is announced when the toast appears. */
  readonly children?: ReactNode;
  /** The word naming the tone. Defaults to Note, Success, Caution or Error. */
  readonly label?: string;
  /** Draws a dismiss button, and runs when it is pressed or the toast times out. */
  readonly onDismiss?: () => void;
  /**
   * The dismiss button's accessible name.
   *
   * @default Dismiss
   */
  readonly dismissLabel?: string;
  /**
   * Milliseconds before `onDismiss` runs by itself. `null` or absent keeps the
   * toast until dismissed. Needs `onDismiss`.
   */
  readonly duration?: number | null;
  /** Classes added to the toast, merged after the recipe's. */
  readonly className?: string;
}

export type { INativeToastAlertProps, INativeToastRegionProps };
