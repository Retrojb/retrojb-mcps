import { BottomSheet, Host } from "@expo/ui";
import { MenuView } from "@expo/ui/community/menu";
import { useState, type ReactElement } from "react";
import { Text, View } from "react-native";

import { Button, Paragraph } from "@retrojb/ui-native";

/**
 * Two native overlays from Expo UI, with content styled by our classes:
 * a bottom sheet (the candidate for a native `Drawer`) and a menu whose trigger
 * is our own `Button` (the candidate for FAB and select menus).
 *
 * `EXPO_PUBLIC_SHEET=open` presents the sheet at start, because the simulator
 * cannot be tapped from a script.
 */
export const OverlayLab = (): ReactElement => {
  const [open, setOpen] = useState(process.env.EXPO_PUBLIC_SHEET === "open");
  const [picked, setPicked] = useState("none");
  const [pinned, setPinned] = useState(false);

  return (
    <View className="gap-4">
      <View className="flex-row gap-2">
        <Button size="sm" onPress={() => setOpen(true)}>
          Open sheet
        </Button>
        <MenuView
          actions={[
            { id: "edit", title: "Edit", image: "pencil.line" },
            { id: "pin", title: "Pin", state: pinned ? "on" : "off" },
            {
              id: "delete",
              title: "Delete",
              image: "trash",
              attributes: { destructive: true },
            },
          ]}
          onPressAction={({ nativeEvent }) => {
            setPicked(nativeEvent.event);
            if (nativeEvent.event === "pin") setPinned((p) => !p);
          }}
        >
          <View className="h-(--control-height-sm) items-center justify-center rounded-control border border-border-strong bg-surface-base px-(--space-3)">
            <Text className="text-label-md text-foreground">Menu trigger</Text>
          </View>
        </MenuView>
      </View>
      <Paragraph size="sm" tone="muted">
        Last menu action: {picked}
      </Paragraph>

      <BottomSheet
        isPresented={open}
        onDismiss={() => setOpen(false)}
        snapPoints={["half", "full"]}
      >
        <View className="gap-(--space-3) p-(--space-4)">
          <Text className="text-title-md text-foreground">Sheet contents</Text>
          <Paragraph>
            Styled with the same classes as the rest of the app.
          </Paragraph>
          <Button intent="secondary" onPress={() => setOpen(false)}>
            Close
          </Button>
        </View>
      </BottomSheet>
    </View>
  );
};
