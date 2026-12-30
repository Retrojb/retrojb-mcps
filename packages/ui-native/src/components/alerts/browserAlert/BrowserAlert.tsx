import { useEffect, useRef } from "react";
import { Alert } from "react-native";

import type { INativeBrowserAlertProps } from "./types";

/**
 * A modal alert, drawn by the system: `UIAlertController` on iOS and an
 * `AlertDialog` on Android, through React Native's `Alert`.
 *
 * @remarks
 * It renders nothing. When `open` becomes `true` it presents the alert, and
 * every route out of it (a button, or the back gesture on Android) calls
 * `onOpenChange(false)`. The caller owns `open`, as on the web.
 *
 * The system draws the alert, so the tone is not coloured and there is no
 * `label` word. Only `danger` shows, as a destructive confirm button.
 *
 * @a11y The system alert dialog, which VoiceOver and TalkBack announce with its
 * title and message. Not yet tested with either.
 *
 * @see packages/ui/src/components/alerts/browserAlert/BrowserAlertSpec.yaml
 *
 * @public
 */
const BrowserAlert = ({
  open,
  title,
  children,
  tone = "info",
  confirmLabel = "OK",
  onConfirm,
  cancelLabel,
  onCancel,
  onOpenChange,
}: INativeBrowserAlertProps): null => {
  const shown = useRef(false);
  const latest = useRef({ onConfirm, onCancel, onOpenChange });
  latest.current = { onConfirm, onCancel, onOpenChange };

  useEffect(() => {
    if (!open || shown.current) return;
    shown.current = true;
    const close = (): void => {
      shown.current = false;
      latest.current.onOpenChange?.(false);
    };
    const isConfirmation =
      cancelLabel !== undefined || latest.current.onCancel !== undefined;

    Alert.alert(
      title,
      children,
      [
        ...(isConfirmation
          ? [
              {
                text: cancelLabel ?? "Cancel",
                style: "cancel" as const,
                onPress: () => {
                  latest.current.onCancel?.();
                  close();
                },
              },
            ]
          : []),
        {
          text: confirmLabel,
          style:
            tone === "danger" ? ("destructive" as const) : ("default" as const),
          onPress: () => {
            latest.current.onConfirm?.();
            close();
          },
        },
      ],
      { cancelable: true, onDismiss: close },
    );
  }, [open, title, children, confirmLabel, cancelLabel, tone]);

  return null;
};

export { BrowserAlert };
