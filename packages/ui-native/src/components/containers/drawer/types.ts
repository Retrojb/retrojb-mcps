import type { DrawerVariants } from "@retrojb/ui-core";
import type { ReactNode } from "react";

interface INativeDrawerBaseProps {
  /** Whether the sheet is presented. Give it to control the drawer. */
  readonly open?: boolean;
  /** Whether the sheet starts presented, when uncontrolled. */
  readonly defaultOpen?: boolean;
  /** Called with `false` when the sheet is dismissed. */
  readonly onOpenChange?: (open: boolean) => void;
  /**
   * Whether tapping outside, or the back gesture, dismisses the sheet. Android
   * honours it. Whether iOS does is not verified.
   *
   * @default true
   */
  readonly dismissOnBackdropClick?: boolean;
  /**
   * The heights the sheet rests at: `sm` is half the screen, `md` lets the
   * sheet be dragged between half and full, `lg` is full height.
   *
   * @default md
   */
  readonly size?: DrawerVariants["size"];
  /**
   * Accepted and ignored: a phone sheet always rises from the bottom.
   *
   * @default end
   */
  readonly side?: DrawerVariants["side"];
  /** The content. It scrolls when taller than the sheet. */
  readonly children?: ReactNode;
  /** Classes added to the panel, merged after the recipe's. */
  readonly panelClassName?: string;
}

/** A drawer named by a visible title. */
interface INativeDrawerTitled extends INativeDrawerBaseProps {
  /** The visible heading, which is also the accessible name. */
  readonly title: ReactNode;
  readonly "aria-label"?: never;
}

/** A drawer named by a label, with no visible heading. */
interface INativeDrawerLabelled extends INativeDrawerBaseProps {
  readonly title?: never;
  /** The accessible name, when there is no visible title. */
  readonly "aria-label": string;
}

/**
 * Props of the native `Drawer`: exactly one of `title` and `aria-label`.
 *
 * @public
 */
type INativeDrawerProps = INativeDrawerTitled | INativeDrawerLabelled;

export type { INativeDrawerProps };
