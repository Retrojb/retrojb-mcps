import {
  DropdownMenu,
  FAB,
  Menu,
  Paragraph,
  type INativeMenuAction,
} from "@retrojb/ui-native";
import { useState, type ReactElement } from "react";
import { Text, View } from "react-native";

const ACTIONS: readonly INativeMenuAction[] = [
  { id: "edit", label: "Edit", icon: "pencil.line" },
  { id: "pin", label: "Pin", icon: "pin", checked: true },
  { id: "delete", label: "Delete", icon: "trash", intent: "danger" },
];

/**
 * The menu family and the FAB. The menu popup and the FAB's press behaviour
 * cannot be driven from a script, so this section shows that each one renders
 * and that the last chosen entry is reported. A person has to open the menus.
 */
export const ActionsLab = (): ReactElement => {
  const [last, setLast] = useState("nothing yet");
  const [on, setOn] = useState(false);

  return (
    <View className="gap-4">
      <Paragraph tone="muted" size="sm">
        Last action: {last}
      </Paragraph>

      <View className="flex-row flex-wrap items-center gap-2">
        <DropdownMenu label="Options" actions={ACTIONS} onAction={setLast} />
        <DropdownMenu
          label="Primary"
          intent="primary"
          actions={ACTIONS}
          onAction={setLast}
        />
        <Menu actions={ACTIONS} onAction={setLast} openOnLongPress>
          <Text className="rounded-control border border-border-strong px-(--space-3) py-(--space-2) text-label-md text-foreground">
            Long press me
          </Text>
        </Menu>
      </View>

      <View className="h-56 overflow-hidden rounded-control border border-border-strong bg-surface-base">
        <FAB
          label="Add"
          icon="plus"
          position="absolute"
          placement="bottom-start"
          onPress={() => setLast("fab add")}
        />
        <FAB
          label="Favourite"
          icon="star"
          pressedIcon="star.fill"
          intent="secondary"
          position="absolute"
          placement="top-end"
          pressed={on}
          onPressedChange={setOn}
        />
        <FAB
          label="Create"
          icon="plus"
          extended
          position="absolute"
          placement="bottom-end"
          actions={ACTIONS}
          onAction={setLast}
          onPress={() => setLast("fab create")}
        />
      </View>
    </View>
  );
};
