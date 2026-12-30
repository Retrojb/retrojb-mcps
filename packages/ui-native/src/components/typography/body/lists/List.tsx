import { Children, type ReactElement } from "react";
import { View } from "react-native";

import { splitTextClasses } from "../../../../splitTextClasses";
import { ListItemContext } from "./context";
import { listStyles } from "./styles";
import type { INativeListProps } from "./types";

/**
 * A list of items on the shared `listStyles` recipe, with a native layer.
 *
 * React Native has no list markers, so the list numbers its own children and
 * hands each one its glyph. It also hands over the recipe's text classes:
 * `text-body-md` on the list's `View` would do nothing, because text style does
 * not inherit from a `View`.
 *
 * @a11y A `View` with `role="list"`, each item `role="listitem"`. The glyph is
 * hidden from the accessibility tree, so VoiceOver and TalkBack read the item
 * count from the roles and not a stray "bullet" (1.3.1).
 *
 * @see packages/ui/src/components/typography/body/lists/ListSpec.yaml
 *
 * @public
 */
const List = ({
  ordered = false,
  size,
  className,
  children,
  ...props
}: INativeListProps): ReactElement => {
  const { box, text } = splitTextClasses(
    listStyles({ ordered, size, className }),
  );

  return (
    <View role="list" className={box} {...props}>
      {Children.toArray(children).map((child, index) => (
        <ListItemContext.Provider
          // The child's own key from `Children.toArray`.
          key={typeof child === "object" && "key" in child ? child.key : index}
          value={{
            marker: ordered ? `${index + 1}.` : "\u2022",
            textClassName: text,
          }}
        >
          {child}
        </ListItemContext.Provider>
      ))}
    </View>
  );
};

export { List };
