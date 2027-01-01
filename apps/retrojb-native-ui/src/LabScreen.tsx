import { Button, Paragraph } from "@retrojb/ui-native";
import { type ReactElement, type ReactNode } from "react";
import { ScrollView, Text, View } from "react-native";
import { Uniwind, useUniwind } from "uniwind";

/**
 * `EXPO_PUBLIC_SECTION=shadows` shows one section on its own, inside whichever
 * tab holds it. It is how a screenshot reaches a section below the fold, since
 * the simulator cannot be scrolled from a script. Unset, a tab shows all of its
 * sections.
 */
const ONLY = process.env.EXPO_PUBLIC_SECTION;

/** Whether a section is shown, given `EXPO_PUBLIC_SECTION`. */
export const show = (name: string): boolean =>
  ONLY === undefined || ONLY === "" || ONLY === name;

export const Section = ({
  name,
  title,
  children,
}: {
  /** The name `EXPO_PUBLIC_SECTION` selects this section by. */
  readonly name: string;
  readonly title: string;
  readonly children: ReactNode;
}): ReactElement | null =>
  show(name) ? (
    <View className="gap-2 border-b border-border-strong pb-4">
      <Text className="text-title-sm text-foreground">{title}</Text>
      {children}
    </View>
  ) : null;

/**
 * One tab's page: the title and theme switch, then the tab's sections. The bar
 * sits below, so the page only needs room at the top for the status bar.
 */
export const LabScreen = ({
  children,
}: {
  readonly children: ReactNode;
}): ReactElement => {
  const { theme } = useUniwind();

  return (
    <View className="flex-1 bg-background">
      <ScrollView contentContainerClassName="gap-6 p-4 pt-16 pb-28">
        <View className="gap-2">
          <Text className="text-heading-lg text-foreground">
            @retrojb/ui-native
          </Text>
          <Paragraph tone="muted">Theme: {theme}</Paragraph>
          <View className="flex-row gap-2">
            <Button
              size="sm"
              intent="secondary"
              onPress={() => Uniwind.setTheme("light")}
            >
              Light
            </Button>
            <Button
              size="sm"
              intent="secondary"
              onPress={() => Uniwind.setTheme("dark")}
            >
              Dark
            </Button>
            <Button
              size="sm"
              intent="secondary"
              onPress={() => Uniwind.setTheme("system")}
            >
              System
            </Button>
          </View>
        </View>
        {children}
      </ScrollView>
    </View>
  );
};
