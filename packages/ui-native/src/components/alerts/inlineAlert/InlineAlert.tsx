import { ALERT_TONE_LABELS, inlineAlertStyles } from "@retrojb/ui-core";
import { type ReactElement } from "react";
import { Text, View } from "react-native";

import { splitTextClasses } from "../../../splitTextClasses";
import { AlertDismiss } from "../AlertDismiss";
import { useAnnounce } from "../useAnnounce";
import type { INativeInlineAlertProps } from "./types";

/**
 * A notice in the screen's flow, beside the thing it is about, with an optional
 * live region, on the shared `inlineAlertStyles` recipe.
 *
 * @remarks
 * ### Why the wrapper is always rendered
 *
 * As on the web, render it unconditionally and change `children`. A screen
 * reader announces changes inside a region it was already tracking, so mounting
 * the region with its text in the same commit usually announces nothing.
 *
 * ### How it is announced
 *
 * Android watches the wrapper through `accessibilityLiveRegion`. iOS has no
 * live regions, so a string message is spoken with `announceForAccessibility`
 * when it changes. A message that is not a string is not announced on iOS.
 *
 * @a11y A `View` with `accessibilityLiveRegion` and, for `assertive`, the
 * `alert` role. The tone is also written as a word (1.4.1). Not yet tested with
 * VoiceOver or TalkBack.
 *
 * @see packages/ui/src/components/alerts/inlineAlert/InlineAlertSpec.yaml
 *
 * @public
 */
const InlineAlert = ({
  children,
  tone = "info",
  size,
  label,
  live = "off",
  onDismiss,
  dismissLabel = "Dismiss",
  className,
  rootClassName,
  ...props
}: INativeInlineAlertProps): ReactElement => {
  const slots = inlineAlertStyles({ tone, size });
  const hasMessage = children != null && children !== false;
  const { box, text } = splitTextClasses(slots.box({ class: className }));

  useAnnounce(live, typeof children === "string" ? children : undefined);

  return (
    <View
      accessibilityLiveRegion={live === "off" ? "none" : live}
      {...(live === "assertive" ? { role: "alert" as const } : {})}
      className={slots.root({ class: rootClassName })}
    >
      {hasMessage ? (
        <View className={box} {...props}>
          {/* `flex-1` so the dismiss button sits at the end instead of pushing past it. */}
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
      ) : null}
    </View>
  );
};

export { InlineAlert };
