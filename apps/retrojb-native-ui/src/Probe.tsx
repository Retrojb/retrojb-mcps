import { type ReactElement } from "react";
import { Text, View } from "react-native";
import { useResolveClassNames } from "uniwind";

/**
 * Shows what Uniwind resolves a class to, as JSON, and draws a box with it.
 *
 * An empty object means Uniwind did not know the class, so the box is unstyled
 * and the row says so. This is how the app answers "does `h-(--control-height-md)`
 * work" without reading Metro output.
 */
export const Probe = ({
  className,
}: {
  readonly className: string;
}): ReactElement => {
  const style = useResolveClassNames(className);
  const resolved = JSON.stringify(style);
  const empty = resolved === "{}" || resolved === undefined;

  return (
    <View className="flex-row items-center gap-2 py-1">
      <View className="w-16 items-center">
        <View className={className} style={{ minWidth: 8, minHeight: 8 }} />
      </View>
      <View className="flex-1">
        <Text className="text-caption text-foreground">
          {className} {empty ? "(NOT RESOLVED)" : ""}
        </Text>
        <Text className="text-caption text-foreground-muted" numberOfLines={2}>
          {resolved}
        </Text>
      </View>
    </View>
  );
};
