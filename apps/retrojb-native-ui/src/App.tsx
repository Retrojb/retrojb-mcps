import {
  Button,
  Paragraph,
  setDensity,
  type Density,
} from "@retrojb/ui-native";
import { StatusBar } from "expo-status-bar";
import { type ReactElement } from "react";
import { ScrollView, Text, View } from "react-native";
import { Uniwind, useUniwind } from "uniwind";

import { ActionsLab } from "./ActionsLab";
import { AlertsLab } from "./AlertsLab";
import { DensityLab } from "./DensityLab";
import { OverlayLab } from "./OverlayLab";
import { Probe } from "./Probe";
import { ShadowLab } from "./ShadowLab";
import { TypographyLab } from "./TypographyLab";

/**
 * `EXPO_PUBLIC_SECTION=shadows npm start` shows one section on its own. It is how
 * a screenshot reaches a section below the fold, since the simulator cannot be
 * scrolled from a script. Unset, the app shows everything.
 */
const ONLY = process.env.EXPO_PUBLIC_SECTION;
const THEME = process.env.EXPO_PUBLIC_THEME;
if (THEME === "light" || THEME === "dark") Uniwind.setTheme(THEME);

const DENSITY = process.env.EXPO_PUBLIC_DENSITY;
if (DENSITY === "compact" || DENSITY === "comfort" || DENSITY === "spacious") {
  setDensity(DENSITY as Density);
}

const show = (name: string): boolean =>
  ONLY === undefined || ONLY === "" || ONLY === name;

const INTENTS = ["primary", "secondary", "ghost", "danger"] as const;
const SIZES = ["sm", "md", "lg"] as const;

const Section = ({
  title,
  children,
}: {
  readonly title: string;
  readonly children: React.ReactNode;
}): ReactElement => (
  <View className="gap-2 border-b border-border-strong pb-4">
    <Text className="text-title-sm text-foreground">{title}</Text>
    {children}
  </View>
);

/**
 * The first things to look at, in order: do the tokens resolve (Probes), does
 * `Button` take its recipe (Buttons), and does dark mode switch (header).
 */
export const App = (): ReactElement => {
  const { theme } = useUniwind();

  return (
    <View className="flex-1 bg-background">
      <ScrollView contentContainerClassName="gap-6 p-4 pt-16">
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

        {show("buttons") && (
          <Section title="Button: intent x size">
            {INTENTS.map((intent) => (
              <View
                key={intent}
                className="flex-row flex-wrap items-center gap-2"
              >
                {SIZES.map((size) => (
                  <Button key={size} intent={intent} size={size}>
                    {intent} {size}
                  </Button>
                ))}
              </View>
            ))}
          </Section>
        )}

        {show("buttons") && (
          <Section title="Button: states">
            <View className="flex-row flex-wrap items-center gap-2">
              <Button disabled>Disabled</Button>
              <Button elevated>Elevated</Button>
              <Button fullWidth intent="secondary">
                Full width
              </Button>
            </View>
          </Section>
        )}

        {show("paragraph") && (
          <Section title="Paragraph">
            <Paragraph size="lg">Large body text</Paragraph>
            <Paragraph size="md">Medium body text</Paragraph>
            <Paragraph size="sm" tone="muted">
              Small muted body text
            </Paragraph>
          </Section>
        )}

        {show("alerts") && (
          <Section title="Alerts">
            <AlertsLab />
          </Section>
        )}

        {show("actions") && (
          <Section title="Menu and FAB">
            <ActionsLab />
          </Section>
        )}

        {show("typography") && (
          <Section title="Typography">
            <TypographyLab />
          </Section>
        )}

        {show("shadows") && (
          <Section title="Shadows">
            <ShadowLab />
          </Section>
        )}

        {show("density") && (
          <Section title="Density">
            <DensityLab />
          </Section>
        )}

        {show("overlays") && (
          <Section title="Overlays">
            <OverlayLab />
          </Section>
        )}

        {show("probes") && (
          <Section title="Probes: does Uniwind resolve it?">
            <Probe className="bg-accent" />
            <Probe className="bg-surface-raised-1" />
            <Probe className="text-foreground-muted" />
            <Probe className="border border-border-strong" />
            <Probe className="rounded-control" />
            <Probe className="p-(--space-4)" />
            <Probe className="h-(--control-height-md)" />
            <Probe className="text-label-md" />
            <Probe className="shadow-raised-1" />
            <Probe className="outline-offset-2" />
            <Probe className="transition-colors" />
          </Section>
        )}
      </ScrollView>
      <StatusBar style="auto" />
    </View>
  );
};
