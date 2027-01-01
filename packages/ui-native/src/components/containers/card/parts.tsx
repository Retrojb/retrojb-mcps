import { type ReactElement } from "react";
import { Text, View } from "react-native";

import { splitTextClasses } from "../../../splitTextClasses";
import { isTextContent } from "../../../utils/isTextContent";
import { useCardContext } from "./context";
import { cardStyles } from "./styles";
import type {
  INativeCardBodyProps,
  INativeCardSectionProps,
  INativeCardTitleProps,
} from "./types";

/**
 * The top of the card's content, for a title and its supporting line.
 *
 * @public
 */
const CardHeader = ({
  className,
  ...props
}: INativeCardSectionProps): ReactElement => (
  <View className={cardStyles().header({ class: className })} {...props} />
);

/**
 * The card's title, a heading to a screen reader. React Native has no heading
 * levels, so there is no `level`.
 *
 * @public
 */
const CardTitle = ({
  className,
  ...props
}: INativeCardTitleProps): ReactElement => {
  const { size } = useCardContext();
  return (
    <Text
      accessibilityRole="header"
      className={cardStyles({ size }).title({ class: className })}
      {...props}
    />
  );
};

/**
 * The card's supporting text. A string is drawn in the body type role; other
 * children sit in a box and style themselves.
 *
 * @public
 */
const CardBody = ({
  className,
  children,
  ...props
}: INativeCardBodyProps): ReactElement => {
  const { size } = useCardContext();
  const { box, text } = splitTextClasses(
    cardStyles({ size }).body({ class: className }),
  );
  return (
    <View className={box} {...props}>
      {isTextContent(children) ? (
        <Text className={text}>{children}</Text>
      ) : (
        children
      )}
    </View>
  );
};

/**
 * A row of actions at the bottom of the card, wrapping when they do not fit.
 *
 * @public
 */
const CardFooter = ({
  className,
  ...props
}: INativeCardSectionProps): ReactElement => (
  <View className={cardStyles().footer({ class: className })} {...props} />
);

export { CardBody, CardFooter, CardHeader, CardTitle };
