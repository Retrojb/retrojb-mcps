import { type ReactElement, useState } from "react";
import { Pressable } from "react-native";

import { haptic } from "../../../haptic";
import { splitTextClasses } from "../../../splitTextClasses";
import { FABFace } from "./FABFace";
import { fabStyles } from "./styles";
import type { INativeFABButtonProps } from "./types";

/**
 * A FAB that runs an action, or toggles when `pressed` or `defaultPressed` is
 * given.
 *
 * @internal
 */
const FABButton = ({
  label,
  icon,
  pressedIcon,
  intent,
  size,
  extended,
  position,
  placement,
  hideFrom: _hideFrom,
  disabled,
  className,
  onPress,
  pressed: pressedProp,
  defaultPressed,
  onPressedChange,
  ...props
}: INativeFABButtonProps): ReactElement => {
  const isToggle = pressedProp !== undefined || defaultPressed !== undefined;
  const [inner, setInner] = useState(defaultPressed ?? false);
  const pressed = pressedProp ?? inner;

  const slots = fabStyles({ intent, size, extended, position, placement });
  const { box, text } = splitTextClasses(slots.button());

  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole={isToggle ? "togglebutton" : "button"}
      accessibilityState={{
        disabled: disabled ?? false,
        ...(isToggle ? { checked: pressed } : {}),
      }}
      disabled={disabled}
      className={slots.root({ class: `${box} ${className ?? ""}` })}
      onPress={() => {
        haptic("light");
        if (isToggle) {
          setInner(!pressed);
          onPressedChange?.(!pressed);
        }
        onPress?.();
      }}
      {...props}
    >
      <FABFace
        icon={isToggle && pressed && pressedIcon ? pressedIcon : icon}
        label={label}
        textClassName={text}
        {...(intent === undefined ? {} : { intent })}
        {...(size === undefined ? {} : { size })}
        {...(extended === undefined ? {} : { extended })}
      />
    </Pressable>
  );
};

export { FABButton };
