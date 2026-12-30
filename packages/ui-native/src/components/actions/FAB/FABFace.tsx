import { Host, Icon, type IconName } from "@expo/ui";
import { type ReactElement } from "react";
import { Text, View } from "react-native";
import { useCSSVariable } from "uniwind";

import { ICON_SIZE } from "./styles";
import type { INativeFABBaseProps } from "./types";

/**
 * What is inside a FAB's button: the icon, and the label when `extended`.
 *
 * The icon is a SwiftUI image on iOS and a Compose icon on Android, so it
 * needs a `Host` and a colour value, and a class cannot colour it. The colour is
 * the recipe's text colour for the intent, read from the same token.
 *
 * @internal
 */
const FABFace = ({
  icon,
  label,
  intent = "primary",
  size = "lg",
  extended = false,
  textClassName,
}: Pick<INativeFABBaseProps, "label" | "intent" | "size" | "extended"> & {
  readonly icon: IconName;
  readonly textClassName: string;
}): ReactElement => {
  const color = useCSSVariable(
    intent === "primary" ? "--color-accent-foreground" : "--color-foreground",
  );

  return (
    <View className="flex-row items-center gap-(--space-2)">
      <Host matchContents>
        <Icon
          name={icon}
          size={ICON_SIZE[size]}
          {...(typeof color === "string" ? { color } : {})}
        />
      </Host>
      {extended ? <Text className={textClassName}>{label}</Text> : null}
    </View>
  );
};

export { FABFace };
