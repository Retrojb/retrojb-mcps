import { type ReactElement, useContext } from "react";
import { View } from "react-native";

import {
  Container,
  OverlaySurfaceContext,
  useContainerBreakpoint,
} from "../container";
import { CardContext } from "./context";
import { cardStyles } from "./styles";
import type { INativeGraphicCardProps } from "./types";

type ILayoutProps = Loose<
  Pick<
    INativeGraphicCardProps,
    | "size"
    | "orientation"
    | "mediaRatio"
    | "media"
    | "children"
    | "contentClassName"
  >
>;

/** Every key may be passed as `undefined`, which the optional props are. */
type Loose<T> = { [K in keyof T]: T[K] | undefined };

const GraphicLayout = ({
  size,
  orientation,
  mediaRatio,
  media,
  children,
  contentClassName,
}: ILayoutProps): ReactElement => {
  const wide = useContainerBreakpoint("md");
  const slots = cardStyles({ size, orientation, mediaRatio, wide });
  return (
    <View className={slots.layout()}>
      <View className={slots.media()}>
        <View className={slots.mediaFill()}>{media}</View>
      </View>
      <View className={slots.content({ class: contentClassName })}>
        {children}
      </View>
    </View>
  );
};

/**
 * A card with a media region and a text column. Vertical, the media is above
 * the text. Horizontal, it is beside the text once the card is 448 pt wide,
 * which a phone held upright never reaches.
 *
 * @public
 */
const GraphicCard = ({
  media,
  size,
  orientation,
  mediaRatio,
  elevated,
  className,
  contentClassName,
  children,
  ...props
}: INativeGraphicCardProps): ReactElement => {
  const inOverlay = useContext(OverlaySurfaceContext);
  const slots = cardStyles({ size, orientation, mediaRatio, elevated });
  return (
    <CardContext.Provider value={{ size: size ?? "md" }}>
      <Container
        className={slots.root({
          class: [inOverlay && "shadow-none", className],
        })}
        {...props}
      >
        <GraphicLayout
          size={size}
          orientation={orientation}
          mediaRatio={mediaRatio}
          media={media}
          contentClassName={contentClassName}
        >
          {children}
        </GraphicLayout>
      </Container>
    </CardContext.Provider>
  );
};

export { GraphicCard };
