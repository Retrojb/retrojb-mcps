/*
 * The native navigation group. It is not re-exported from the package entry
 * point: `TabNavigation` imports `expo-router`, an optional peer, and an app
 * that does not use the router must still be able to import the library.
 * Import it from `@retrojb/ui-native/navigation`.
 */
export {
  TabNavigation,
  type INativeTabNavigationProps,
  type ITabNavigationItem,
  type TabMaterialSymbol,
  type TabSymbol,
} from "./components/navigation/TabNavigation";
