import { drawerStyles } from "@retrojb/ui-core";
import type { SnapPoint } from "@expo/ui";
import { type ReactElement } from "react";

import { Sheet } from "../Sheet";
import type { INativeDrawerProps } from "./types";

/** `size` as the heights the sheet can rest at. */
const SNAP_POINTS: Record<"sm" | "md" | "lg", SnapPoint[]> = {
  sm: ["half"],
  md: ["half", "full"],
  lg: ["full"],
};

/**
 * A panel over the screen with a scrim. On a phone it is a bottom sheet, which
 * Expo UI draws with the platform's own sheet, and `size` picks how tall it
 * can be. `side` and `resizable` have no phone equivalent. Give it exactly one
 * of `title` and `aria-label`.
 *
 * @public
 */
const Drawer = ({
  open,
  defaultOpen,
  onOpenChange,
  dismissOnBackdropClick,
  size = "md",
  side,
  title,
  "aria-label": ariaLabel,
  children,
  panelClassName,
}: INativeDrawerProps): ReactElement => {
  const slots = drawerStyles({ side, size });
  return (
    <Sheet
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      dismissOnBackdropClick={dismissOnBackdropClick}
      title={title}
      accessibilityLabel={ariaLabel}
      snapPoints={SNAP_POINTS[size]}
      panelClassName={slots.panel({ class: panelClassName })}
      titleClassName={slots.title()}
    >
      {children}
    </Sheet>
  );
};

export { Drawer };
