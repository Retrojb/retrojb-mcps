// Uniwind compiles this file and everything it imports. Without this import no
// class resolves. It was `index.ts`'s job before the app used a router.
import "../global.css";

import { setDensity, type Density } from "@retrojb/ui-native";
import { TabNavigation } from "@retrojb/ui-native/navigation";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { type ReactElement, useEffect } from "react";
import { Uniwind } from "uniwind";

const THEME = process.env.EXPO_PUBLIC_THEME;
if (THEME === "light" || THEME === "dark") Uniwind.setTheme(THEME);

const DENSITY = process.env.EXPO_PUBLIC_DENSITY;
if (DENSITY === "compact" || DENSITY === "comfort" || DENSITY === "spacious") {
  setDensity(DENSITY as Density);
}

/**
 * Which tab each `EXPO_PUBLIC_SECTION` lives in. The screenshot script opens
 * the app on a section, and it cannot tap a tab, so the layout opens that
 * section's tab itself.
 */
const TAB_OF: Readonly<Record<string, string>> = {
  buttons: "/",
  actions: "/",
  alerts: "/alerts",
  containers: "/containers",
  overlays: "/containers",
  forms: "/forms",
  paragraph: "/more",
  typography: "/more",
  shadows: "/more",
  density: "/more",
  probes: "/more",
};

const START = TAB_OF[process.env.EXPO_PUBLIC_SECTION ?? ""];

/**
 * The lab's five tabs. The first holds the actions, the rest one group each,
 * and `More` the pages that are not a component group.
 */
const TABS = [
  {
    name: "index",
    label: "Actions",
    icon: { sf: "hand.tap", md: "touch_app" },
  },
  {
    name: "alerts",
    label: "Alerts",
    icon: { sf: "bell", md: "notifications" },
  },
  {
    name: "containers",
    label: "Containers",
    icon: { sf: "square.stack", md: "layers" },
  },
  {
    name: "forms",
    label: "Forms",
    icon: { sf: "slider.horizontal.3", md: "tune" },
  },
  {
    name: "more",
    label: "More",
    icon: { sf: "ellipsis", md: "more_horiz" },
  },
] as const;

export default function Layout(): ReactElement {
  const router = useRouter();

  useEffect(() => {
    if (START !== undefined && START !== "/") router.navigate(START);
  }, [router]);

  return (
    <>
      <TabNavigation tabs={TABS} />
      <StatusBar style="auto" />
    </>
  );
}
