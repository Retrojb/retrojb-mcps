import { type ReactElement } from "react";
import { View } from "react-native";

import { toastRegionStyles } from "./styles";
import type { INativeToastRegionProps } from "./types";

/**
 * The container a toast is added to. Mount it once and append toasts into it.
 *
 * @remarks
 * Android watches it as a live region, so a toast added inside is read out. iOS
 * has no live regions: each `ToastAlert` announces its own text when it mounts.
 *
 * Place it as a direct child of the screen. It covers a corner whether or not it
 * holds a toast, so it ignores touches (`pointer-events-none`) and each toast
 * takes them back for itself.
 *
 * @a11y A `View` with `accessibilityLiveRegion` and the label as its name. Not
 * yet tested with VoiceOver or TalkBack.
 *
 * @see packages/ui/src/components/alerts/toastAlert/ToastAlertSpec.yaml
 *
 * @public
 */
const ToastRegion = ({
  children,
  label,
  live = "polite",
  placement,
  className,
  ...props
}: INativeToastRegionProps): ReactElement => (
  <View
    accessibilityLabel={label}
    accessibilityLiveRegion={live}
    className={toastRegionStyles({ placement, class: className })}
    {...props}
  >
    {children}
  </View>
);

export { ToastRegion };
