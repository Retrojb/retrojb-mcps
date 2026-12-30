import * as Haptics from "expo-haptics";

import { createHaptic } from "./haptics";

/**
 * Plays a haptic through `expo-haptics`. Components in this package use it;
 * an app can import it from `@retrojb/ui-native` for its own controls.
 *
 * @public
 */
export const haptic = createHaptic(Haptics);
