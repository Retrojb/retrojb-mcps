import type { CardVariants } from "@retrojb/ui-core";
import type { ReactNode } from "react";
import type { PressableProps, TextProps, ViewProps } from "react-native";

/** What a card's heading and body read from the card. */
interface INativeCardContextValue {
  readonly size: NonNullable<CardVariants["size"]>;
}

/** Elevation, shared by every card. */
interface INativeCardElevationProps {
  /**
   * Lifts the card off its surface with a shadow and the `raised-1` fill.
   *
   * @default false
   */
  readonly elevated?: CardVariants["elevated"];
}

/**
 * Props of the native `Card`.
 *
 * @public
 */
interface INativeCardProps
  extends
    Omit<ViewProps, "children" | "className">,
    Pick<CardVariants, "size">,
    INativeCardElevationProps {
  /** The card's content. */
  readonly children?: ReactNode;
  /** Classes added to the box, merged after the recipe's. */
  readonly className?: string;
}

/**
 * Props of the native `GraphicCard`.
 *
 * @public
 */
interface INativeGraphicCardProps
  extends
    Omit<ViewProps, "children" | "className">,
    Pick<CardVariants, "size" | "orientation" | "mediaRatio">,
    INativeCardElevationProps {
  /**
   * The image or other graphic. It is placed in a region that fills the media
   * area, so give an `Image` `className="size-full"` and a `resizeMode` of
   * `cover`.
   */
  readonly media: ReactNode;
  /** The text content. */
  readonly children?: ReactNode;
  /** Classes added to the box, merged after the recipe's. */
  readonly className?: string;
  /** Classes added to the content column. */
  readonly contentClassName?: string;
}

/**
 * Props of the native `InteractiveCard`.
 *
 * @public
 */
interface INativeInteractiveCardProps
  extends
    Omit<ViewProps, "children" | "className">,
    Pick<PressableProps, "onPress" | "onLongPress">,
    Pick<CardVariants, "size" | "orientation" | "mediaRatio" | "elevation"> {
  /** The card's name. A string is also the accessible name. */
  readonly title: ReactNode;
  /** The media region. */
  readonly media?: ReactNode;
  /** The description, read as the accessibility hint when it is a string. */
  readonly children?: ReactNode;
  /**
   * Separate controls under the card. They are not part of the pressable
   * region, so each stays reachable on its own with a screen reader.
   */
  readonly actions?: ReactNode;
  /** Stops the card from being pressed and dims it. */
  readonly disabled?: boolean;
  /**
   * Resting elevation. `elevated` is the older way to say `raised-1` or `flat`.
   *
   * @default raised-2
   */
  readonly elevation?: CardVariants["elevation"];
  /** `true` is `raised-1` and `false` is `flat`. `elevation` wins. */
  readonly elevated?: CardVariants["elevated"];
  /** Classes added to the box, merged after the recipe's. */
  readonly className?: string;
}

/** Props of `CardHeader` and `CardFooter`. */
type INativeCardSectionProps = Omit<ViewProps, "className"> & {
  readonly className?: string;
};

/** Props of `CardTitle`. */
type INativeCardTitleProps = Omit<TextProps, "className"> & {
  readonly className?: string;
};

/** Props of `CardBody`. */
type INativeCardBodyProps = Omit<ViewProps, "className"> & {
  readonly className?: string;
};

export type {
  INativeCardBodyProps,
  INativeCardContextValue,
  INativeCardElevationProps,
  INativeCardProps,
  INativeCardSectionProps,
  INativeCardTitleProps,
  INativeGraphicCardProps,
  INativeInteractiveCardProps,
};
