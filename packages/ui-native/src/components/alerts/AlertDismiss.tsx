import { type ReactElement } from "react";
import { Pressable, Text } from "react-native";

import { ALERT_DISMISS, tv } from "@retrojb/ui-core";

import { splitTextClasses } from "../../splitTextClasses";

/** The dismiss button's classes, with the native press colour. */
const dismissStyles = tv({
  base: [...ALERT_DISMISS, "active:text-foreground"],
});

/**
 * The close button of an alert: a 24 pt square holding a multiplication sign,
 * named by `label` for VoiceOver and TalkBack. The web draws the same sign
 * (`&times;`), so there is no icon to choose per platform.
 *
 * @internal
 */
const AlertDismiss = ({
  label,
  onPress,
}: {
  readonly label: string;
  readonly onPress: () => void;
}): ReactElement => {
  const { box, text } = splitTextClasses(dismissStyles());

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={10}
      className={box}
      onPress={onPress}
    >
      <Text aria-hidden className={text}>
        {"\u00d7"}
      </Text>
    </Pressable>
  );
};

export { AlertDismiss };
