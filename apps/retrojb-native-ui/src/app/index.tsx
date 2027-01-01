import { Button } from "@retrojb/ui-native";
import { type ReactElement } from "react";
import { View } from "react-native";

import { ActionsLab } from "../ActionsLab";
import { LabScreen, Section } from "../LabScreen";

const INTENTS = ["primary", "secondary", "ghost", "danger"] as const;
const SIZES = ["sm", "md", "lg"] as const;

export default function ActionsTab(): ReactElement {
  return (
    <LabScreen>
      <Section name="buttons" title="Button: intent x size">
        {INTENTS.map((intent) => (
          <View key={intent} className="flex-row flex-wrap items-center gap-2">
            {SIZES.map((size) => (
              <Button key={size} intent={intent} size={size}>
                {intent} {size}
              </Button>
            ))}
          </View>
        ))}
      </Section>
      <Section name="buttons" title="Button: states">
        <View className="flex-row flex-wrap items-center gap-2">
          <Button disabled>Disabled</Button>
          <Button elevated>Elevated</Button>
          <Button fullWidth intent="secondary">
            Full width
          </Button>
        </View>
      </Section>
      <Section name="actions" title="Menu and FAB">
        <ActionsLab />
      </Section>
    </LabScreen>
  );
}
