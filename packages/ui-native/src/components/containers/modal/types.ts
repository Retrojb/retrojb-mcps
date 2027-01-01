import type { ModalVariants } from "@retrojb/ui-core";
import type { ReactNode } from "react";

interface INativeModalBaseProps {
  /** Whether the sheet is presented. Give it to control the modal. */
  readonly open?: boolean;
  /** Whether the sheet starts presented, when uncontrolled. */
  readonly defaultOpen?: boolean;
  /** Called with `false` when the sheet is dismissed. */
  readonly onOpenChange?: (open: boolean) => void;
  /**
   * Whether tapping outside, or the back gesture, dismisses the sheet.
   *
   * @default true
   */
  readonly dismissOnBackdropClick?: boolean;
  /**
   * Accepted and ignored: the sheet opens at the platform's default height.
   *
   * @default md
   */
  readonly size?: ModalVariants["size"];
  /** The content. */
  readonly children?: ReactNode;
  /** Classes added to the panel, merged after the recipe's. */
  readonly panelClassName?: string;
}

/** A modal named by a visible title. */
interface INativeModalTitled extends INativeModalBaseProps {
  /** The visible heading, which is also the accessible name. */
  readonly title: ReactNode;
  readonly "aria-label"?: never;
}

/** A modal named by a label, with no visible heading. */
interface INativeModalLabelled extends INativeModalBaseProps {
  readonly title?: never;
  /** The accessible name, when there is no visible title. */
  readonly "aria-label": string;
}

/**
 * Props of the native `Modal`: exactly one of `title` and `aria-label`.
 *
 * @public
 */
type INativeModalProps = INativeModalTitled | INativeModalLabelled;

export type { INativeModalProps };
