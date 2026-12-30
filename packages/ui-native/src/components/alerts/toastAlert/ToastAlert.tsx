import { ALERT_TONE_LABELS, toastAlertStyles } from "@retrojb/ui-core";
import { type ReactElement, useEffect } from "react";
import { AccessibilityInfo, Text, View } from "react-native";

import { splitTextClasses } from "../../../splitTextClasses";
import { AlertDismiss } from "../AlertDismiss";
import type { INativeToastAlertProps } from "./types";

/**
 * A floating message that lives inside a `ToastRegion`, on the shared
 * `toastAlertStyles` recipe.
 *
 * @remarks
 * A string message is announced with `announceForAccessibility` when the toast
 * mounts, because iOS has no live regions. Android reads it through the region.
 *
 * Unlike the web toast, a timeout is not paused while the person is touching
 * the toast: there is no hover, and a pause on touch is not designed yet. Leave
 * `duration` off when the message needs time to be read (2.2.1).
 *
 * @a11y A `View` with a visible tone word and, with `onDismiss`, a named dismiss
 * button. Not yet tested with VoiceOver or TalkBack.
 *
 * @see packages/ui/src/components/alerts/toastAlert/ToastAlertSpec.yaml
 *
 * @public
 */
const ToastAlert = ({
  children,
  tone = "info",
  label,
  onDismiss,
  dismissLabel = "Dismiss",
  duration,
  className,
  ...props
}: INativeToastAlertProps): ReactElement => {
  const slots = toastAlertStyles({ tone });
  const { box, text } = splitTextClasses(slots.box({ class: className }));
  const message = typeof children === "string" ? children : undefined;

  useEffect(() => {
    if (message) AccessibilityInfo.announceForAccessibility(message);
  }, [message]);

  useEffect(() => {
    if (duration == null || onDismiss === undefined) return undefined;
    const timer = setTimeout(onDismiss, duration);
    return () => clearTimeout(timer);
  }, [duration, onDismiss]);

  return (
    <View className={box} {...props}>
      <View className={slots.content({ class: "flex-1" })}>
        <Text className={slots.label()}>
          {label ?? ALERT_TONE_LABELS[tone]}
        </Text>
        <View className={slots.message()}>
          {typeof children === "string" ? (
            <Text className={text}>{children}</Text>
          ) : (
            children
          )}
        </View>
      </View>
      {onDismiss === undefined ? null : (
        <AlertDismiss label={dismissLabel} onPress={onDismiss} />
      )}
    </View>
  );
};

export { ToastAlert };
