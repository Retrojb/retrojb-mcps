import { ALERT_TONE_LABELS, bannerStyles } from "@retrojb/ui-core";
import { type ReactElement, useState } from "react";
import { Pressable, Text, View } from "react-native";

import { splitTextClasses } from "../../../splitTextClasses";
import { AlertDismiss } from "../AlertDismiss";
import { useAnnounce } from "../useAnnounce";
import type { INativeBannerProps } from "./types";

/**
 * A full-width notice, with a heading and body text, on the shared
 * `bannerStyles` recipe.
 *
 * @remarks
 * The web collapses the body under the heading below the `md` breakpoint and
 * shows it above. A phone is always below it, so the native banner is always the
 * collapsed form: a heading that opens the body. It has no tone icon, because
 * the web's icons are Lucide SVG and the native icon story is not settled for
 * this component. The tone is the word, the edge colour, and the live region.
 *
 * `sticky` is accepted and ignored: the screen decides where the banner sits.
 *
 * @a11y A `View`, with the heading as a button that carries
 * `accessibilityState.expanded` when there is a body. The tone word is part of
 * the accessible name. Not yet tested with VoiceOver or TalkBack.
 *
 * @see packages/ui/src/components/alerts/banner/BannerSpec.yaml
 *
 * @public
 */
const Banner = ({
  title,
  children,
  tone = "info",
  sticky,
  live = "off",
  dismissible = true,
  open: openProp,
  defaultOpen = true,
  onOpenChange,
  defaultExpanded = false,
  dismissLabel = "Dismiss",
  toneLabel,
  className,
  ...props
}: INativeBannerProps): ReactElement | null => {
  const [inner, setInner] = useState(defaultOpen);
  const [expanded, setExpanded] = useState(defaultExpanded);
  const open = openProp ?? inner;
  const slots = bannerStyles({ tone, sticky });
  const hasBody = children != null && children !== false;
  const { box: toggleBox, text: toggleText } = splitTextClasses(slots.toggle());
  const name = `${toneLabel ?? ALERT_TONE_LABELS[tone]}: ${title}`;

  useAnnounce(open ? live : "off", name);

  if (!open) return null;

  return (
    <View
      accessibilityLiveRegion={live === "off" ? "none" : live}
      {...(live === "assertive" ? { role: "alert" as const } : {})}
      className={slots.root({ class: className })}
      {...props}
    >
      <View className={slots.row()}>
        <View className={slots.content()}>
          {hasBody ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={name}
              accessibilityState={{ expanded }}
              className={toggleBox}
              onPress={() => setExpanded((current) => !current)}
            >
              {/* A `Pressable` does not take `flex-row` from its class here,
                  so the row is a `View` inside it. */}
              <View className="w-full flex-row items-center justify-between gap-(--space-3)">
                <Text className={`flex-1 ${toggleText}`}>{name}</Text>
                <Text aria-hidden className={slots.chevron()}>
                  {expanded ? "\u25b2" : "\u25bc"}
                </Text>
              </View>
            </Pressable>
          ) : (
            <Text accessibilityRole="header" className={slots.heading()}>
              {name}
            </Text>
          )}
          {hasBody && expanded ? (
            <View className={slots.body()}>
              {typeof children === "string" ? (
                <Text className="text-body-md text-foreground">{children}</Text>
              ) : (
                children
              )}
            </View>
          ) : null}
        </View>
        {dismissible ? (
          <AlertDismiss
            label={dismissLabel}
            onPress={() => {
              setInner(false);
              onOpenChange?.(false);
            }}
          />
        ) : null}
      </View>
    </View>
  );
};

export { Banner };
