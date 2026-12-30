import { Children, isValidElement, use, type ReactElement } from "react";
import { Text, View } from "react-native";

import { splitTextClasses } from "../../../../splitTextClasses";
import { ListItemContext } from "./context";
import { List } from "./List";
import { listItemStyles, markerStyles } from "./styles";
import type { INativeListItemProps } from "./types";

/** Joins the class strings that exist. The recipes have already resolved conflicts. */
const join = (...parts: readonly (string | undefined)[]): string =>
  parts.filter(Boolean).join(" ");

/**
 * One item of a `List`: a glyph column and the item's text. A `List` among the
 * children is drawn below the text, which is how a nested list reads on the
 * web.
 *
 * Outside a `List` it renders its text with no glyph.
 *
 * @a11y A `View` with `role="listitem"`. The glyph is `aria-hidden`.
 *
 * @see packages/ui/src/components/typography/body/lists/ListSpec.yaml
 *
 * @public
 */
const ListItem = ({
  className,
  children,
  ...props
}: INativeListItemProps): ReactElement => {
  const list = use(ListItemContext);
  const all = Children.toArray(children);
  const nested = all.filter(
    (child) => isValidElement(child) && child.type === List,
  );
  const content = all.filter((child) => !nested.includes(child));
  const { box, text } = splitTextClasses(listItemStyles({ className }));

  return (
    <View role="listitem" className={join("flex-row", box)}>
      {list ? (
        <Text aria-hidden className={join(list.textClassName, markerStyles())}>
          {list.marker}
        </Text>
      ) : null}
      <View className="min-w-0 flex-1">
        <Text className={join(list?.textClassName, text)} {...props}>
          {content}
        </Text>
        {nested}
      </View>
    </View>
  );
};

export { ListItem };
