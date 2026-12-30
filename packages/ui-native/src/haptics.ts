import type * as ExpoHaptics from "expo-haptics";

/**
 * What a component can ask for. `selection` is the light tick for a changed
 * choice, `light` to `heavy` and `soft` and `rigid` are impacts, and the last
 * three are the system notification patterns.
 *
 * @public
 */
export type HapticKind =
  | "selection"
  | "light"
  | "medium"
  | "heavy"
  | "soft"
  | "rigid"
  | "success"
  | "warning"
  | "error";

/** The part of `expo-haptics` this package calls. */
export type HapticsEngine = Pick<
  typeof ExpoHaptics,
  | "impactAsync"
  | "notificationAsync"
  | "selectionAsync"
  | "ImpactFeedbackStyle"
  | "NotificationFeedbackType"
>;

/**
 * Builds the function components call to play a haptic.
 *
 * The engine is passed in so the mapping from kind to call can be tested
 * without a device. Playing never throws and never rejects: a simulator, an
 * unsupported device or a user who turned haptics off must not break a press.
 *
 * @example
 * ```ts
 * const haptic = createHaptic(await import("expo-haptics"));
 * haptic("light");
 * ```
 *
 * @public
 */
export const createHaptic =
  (engine: HapticsEngine) =>
  (kind: HapticKind): void => {
    const { ImpactFeedbackStyle: impact, NotificationFeedbackType: notice } =
      engine;
    let played: Promise<void>;
    try {
      switch (kind) {
        case "selection":
          played = engine.selectionAsync();
          break;
        case "light":
          played = engine.impactAsync(impact.Light);
          break;
        case "medium":
          played = engine.impactAsync(impact.Medium);
          break;
        case "heavy":
          played = engine.impactAsync(impact.Heavy);
          break;
        case "soft":
          played = engine.impactAsync(impact.Soft);
          break;
        case "rigid":
          played = engine.impactAsync(impact.Rigid);
          break;
        case "success":
          played = engine.notificationAsync(notice.Success);
          break;
        case "warning":
          played = engine.notificationAsync(notice.Warning);
          break;
        case "error":
          played = engine.notificationAsync(notice.Error);
          break;
      }
    } catch {
      return;
    }
    played.catch(() => undefined);
  };
