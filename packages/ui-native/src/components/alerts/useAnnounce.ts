import { useEffect, useRef } from "react";
import { AccessibilityInfo } from "react-native";

import type { AlertLiveness } from "@retrojb/ui-core";

/**
 * Says `text` through the screen reader when it changes, for a notice that is
 * not a live region on iOS.
 *
 * Android has `accessibilityLiveRegion`, which watches a view and speaks when
 * its text changes, so the alerts set that. iOS has no equivalent, so the
 * message is announced with `announceForAccessibility` instead. `assertive` is
 * announced as it arrives; `polite` is queued behind speech in progress by the
 * system. Nothing is announced when `live` is `off`, or for the text the
 * component mounted with.
 *
 * @internal
 */
const useAnnounce = (live: AlertLiveness, text: string | undefined): void => {
  const previous = useRef(text);

  useEffect(() => {
    if (live !== "off" && text && text !== previous.current) {
      AccessibilityInfo.announceForAccessibility(text);
    }
    previous.current = text;
  }, [live, text]);
};

export { useAnnounce };
