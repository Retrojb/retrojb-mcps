import {
  Button,
  DensityScope,
  Paragraph,
  setDensity,
  type Density,
} from "@retrojb/ui-native";
import { type ReactElement } from "react";
import { Text, View } from "react-native";

const DENSITIES: readonly Density[] = ["compact", "comfort", "spacious"];

/**
 * `DensityScope` rows show the three scales side by side. The buttons at the
 * top call `setDensity`, which changes the whole app, including the buttons in
 * the scoped rows' parents and the section itself.
 */
export const DensityLab = (): ReactElement => (
  <View className="gap-4">
    <View className="gap-2">
      <Paragraph size="sm" tone="muted">
        App level, `setDensity`:
      </Paragraph>
      <View className="flex-row gap-2">
        {DENSITIES.map((density) => (
          <Button
            key={density}
            size="sm"
            intent="secondary"
            onPress={() => setDensity(density)}
          >
            {density}
          </Button>
        ))}
      </View>
    </View>

    {DENSITIES.map((density) => (
      <DensityScope key={density} density={density}>
        <View className="gap-(--space-3) rounded-control border border-border-strong bg-surface-base p-(--space-4)">
          <Text className="text-label-md text-foreground">{density}</Text>
          <View className="flex-row gap-(--space-2)">
            <Button size="sm">One</Button>
            <Button size="sm" intent="secondary">
              Two
            </Button>
            <Button size="sm" intent="ghost">
              Three
            </Button>
          </View>
        </View>
      </DensityScope>
    ))}
  </View>
);
