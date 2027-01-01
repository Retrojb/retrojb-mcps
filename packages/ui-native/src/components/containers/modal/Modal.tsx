import { modalStyles } from "@retrojb/ui-core";
import { type ReactElement } from "react";

import { Sheet } from "../Sheet";
import type { INativeModalProps } from "./types";

/**
 * A modal for capturing a small amount of input. On a phone it is a bottom
 * sheet at the platform's default height (about half the screen on iOS, as
 * seen on the simulator), which Expo UI draws. Give it exactly one of `title` and `aria-label`.
 *
 * @public
 */
const Modal = ({
  open,
  defaultOpen,
  onOpenChange,
  dismissOnBackdropClick,
  size,
  title,
  "aria-label": ariaLabel,
  children,
  panelClassName,
}: INativeModalProps): ReactElement => {
  const slots = modalStyles({ size });
  return (
    <Sheet
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      dismissOnBackdropClick={dismissOnBackdropClick}
      title={title}
      accessibilityLabel={ariaLabel}
      panelClassName={slots.panel({ class: panelClassName })}
      titleClassName={slots.title()}
    >
      {children}
    </Sheet>
  );
};

export { Modal };
