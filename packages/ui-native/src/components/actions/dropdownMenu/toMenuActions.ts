import type { MenuAction } from "@expo/ui/community/menu";

import type { INativeMenuAction } from "./types";

/**
 * Turns this library's menu entries into the shape `MenuView` takes.
 *
 * Kept apart from the component so it can be tested without React Native.
 *
 * @internal
 */
const toMenuActions = (actions: readonly INativeMenuAction[]): MenuAction[] =>
  actions.map((action) => ({
    id: action.id,
    title: action.label,
    ...(action.icon === undefined ? {} : { image: action.icon }),
    ...(action.checked === undefined
      ? {}
      : { state: action.checked ? ("on" as const) : ("off" as const) }),
    attributes: {
      destructive: action.intent === "danger",
      disabled: action.disabled === true,
      hidden: action.hidden === true,
    },
    ...(action.actions === undefined
      ? {}
      : {
          subactions: toMenuActions(action.actions),
          displayInline: action.inline === true,
        }),
  }));

export { toMenuActions };
