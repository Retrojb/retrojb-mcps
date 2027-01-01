import { Children, type ReactElement, type ReactNode, useContext } from "react";
import { Pressable, Text, View } from "react-native";

import { splitTextClasses } from "../../../splitTextClasses";
import { isTextContent } from "../../../utils/isTextContent";
import {
  Container,
  OverlaySurfaceContext,
  useContainerBreakpoint,
} from "../container";
import { CardContext } from "./context";
import { cardStyles } from "./styles";
import type { INativeInteractiveCardProps } from "./types";

const present = (node: ReactNode): boolean => node != null && node !== false;

type IFrameProps = Loose<
  Pick<
    INativeInteractiveCardProps,
    | "size"
    | "orientation"
    | "mediaRatio"
    | "media"
    | "title"
    | "children"
    | "actions"
    | "disabled"
    | "onPress"
    | "onLongPress"
  >
>;

/** Every key may be passed as `undefined`, which the optional props are. */
type Loose<T> = { [K in keyof T]: T[K] | undefined };

const InteractiveFrame = ({
  size,
  orientation,
  mediaRatio,
  media,
  title,
  children,
  actions,
  disabled,
  onPress,
  onLongPress,
}: IFrameProps): ReactElement => {
  const wide = useContainerBreakpoint("md");
  const slots = cardStyles({
    size,
    orientation,
    mediaRatio,
    wide,
    interactive: true,
    pressable: disabled !== true,
  });
  const { box: titleBox, text: titleText } = splitTextClasses(slots.title());
  const { box: bodyBox, text: bodyText } = splitTextClasses(slots.body());
  const hint = isTextContent(children)
    ? Children.toArray(children).join("")
    : undefined;
  const name = typeof title === "string" ? title : undefined;

  return (
    <>
      <View className={slots.layout()}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={name}
          accessibilityHint={hint}
          accessibilityState={{ disabled: disabled === true }}
          disabled={disabled}
          onPress={onPress}
          onLongPress={onLongPress}
          className={slots.main()}
        >
          {present(media) ? (
            <View className={slots.media()}>
              <View className={slots.mediaFill()}>{media}</View>
            </View>
          ) : null}
          <View className={slots.content()}>
            {typeof title === "string" ? (
              <Text className={`${titleBox} ${titleText}`.trim()}>{title}</Text>
            ) : (
              title
            )}
            {present(children) ? (
              <View className={bodyBox}>
                {isTextContent(children) ? (
                  <Text className={bodyText}>{children}</Text>
                ) : (
                  children
                )}
              </View>
            ) : null}
          </View>
        </Pressable>
      </View>
      {present(actions) ? (
        <View
          className={slots.footer({
            class: "px-(--space-4) pb-(--space-4)",
          })}
        >
          {actions}
        </View>
      ) : null}
    </>
  );
};

const resolveElevation = (
  elevation: INativeInteractiveCardProps["elevation"],
  elevated: INativeInteractiveCardProps["elevated"],
): NonNullable<INativeInteractiveCardProps["elevation"]> =>
  elevation ??
  (elevated === true ? "raised-1" : elevated === false ? "flat" : "raised-2");

/**
 * A card that is one control: pressing the media or the text runs `onPress`.
 * `actions` sit under it as separate controls, so a screen reader reaches
 * each. The web draws this with a stretched link; there is no `href`, so pass
 * an `onPress` that navigates.
 *
 * @public
 */
const InteractiveCard = ({
  title,
  media,
  children,
  actions,
  size,
  orientation,
  mediaRatio,
  elevation,
  elevated,
  disabled,
  className,
  onPress,
  onLongPress,
  ...props
}: INativeInteractiveCardProps): ReactElement => {
  const inOverlay = useContext(OverlaySurfaceContext);
  const slots = cardStyles({
    size,
    orientation,
    mediaRatio,
    interactive: true,
    disabled,
    elevation: resolveElevation(elevation, elevated),
  });
  return (
    <CardContext.Provider value={{ size: size ?? "md" }}>
      <Container
        className={slots.root({
          class: [inOverlay && "shadow-none", className],
        })}
        {...props}
      >
        <InteractiveFrame
          size={size}
          orientation={orientation}
          mediaRatio={mediaRatio}
          media={media}
          title={title}
          actions={actions}
          disabled={disabled}
          onPress={onPress}
          onLongPress={onLongPress}
        >
          {children}
        </InteractiveFrame>
      </Container>
    </CardContext.Provider>
  );
};

export { InteractiveCard };
