import type { ReactNode } from "react";

import type { INativeMenuAction } from "../dropdownMenu";

/**
 * What `FABMenu` receives once `FAB` has resolved the recipe. Internal: each
 * platform's `FABMenu` file takes the same props, so `FAB` does not branch on
 * the platform.
 *
 * @internal
 */
interface IFABMenuSurfaceProps {
  /** The accessible name. */
  readonly label: string;
  readonly actions: readonly INativeMenuAction[];
  readonly onAction?: (id: string) => void;
  /** A tap runs this and a long press opens the menu. Without it a tap opens the menu. */
  readonly onPress?: () => void;
  readonly disabled?: boolean;
  /** Positioning classes, for the wrapper `View`. */
  readonly rootClassName: string;
  /** The button's box classes (fill, border, size). */
  readonly surfaceClassName: string;
  /** The icon and label. */
  readonly face: ReactNode;
}

export type { IFABMenuSurfaceProps };
