import { toggleStyles } from "@retrojb/ui-core";
import { type ReactElement } from "react";
import { Pressable, Text, View } from "react-native";

import { useControlled } from "../../../hooks/useControlled";
import { FormText, present } from "../Text";
import type { INativeToggleProps } from "./types";

/** The thumb travels the track's width less its own width and margins. */
const TRAVEL = { sm: "translate-x-4", md: "translate-x-5" } as const;

/**
 * A switch that is on or off. The native counterpart of the web `Toggle`: a
 * `Pressable` with the `switch` role and a drawn track and thumb. It moves with
 * no transition, and a check shows in the thumb when on, so the state is not
 * told by position and colour alone.
 *
 * @public
 */
const Toggle = ({
  label,
  description,
  error,
  checked,
  defaultChecked = false,
  onCheckedChange,
  disabled = false,
  size = "md",
  labelPosition = "start",
  className,
  rootClassName,
  ...props
}: INativeToggleProps): ReactElement => {
  const [on, setOn] = useControlled(checked, defaultChecked, onCheckedChange);
  const invalid = present(error);
  const slots = toggleStyles({ size, labelPosition, invalid });
  const track = [
    "flex-row items-center",
    on && "bg-accent",
    on && !invalid && "border-accent",
    className,
  ];

  const control = (
    <View className={slots.control({ class: track })}>
      <View
        className={slots.thumb({
          class: [
            "items-center justify-center",
            on && `${TRAVEL[size ?? "md"]} bg-accent-foreground`,
          ],
        })}
      >
        {on ? (
          <Text
            aria-hidden
            className="text-accent"
            style={{ fontSize: 10, lineHeight: 12 }}
          >
            {"\u2713"}
          </Text>
        ) : null}
      </View>
    </View>
  );

  return (
    <View className={slots.root({ class: rootClassName })} {...props}>
      <Pressable
        accessibilityRole="switch"
        {...(typeof label === "string" ? { accessibilityLabel: label } : {})}
        accessibilityState={{ checked: on, disabled }}
        disabled={disabled}
        hitSlop={10}
        onPress={() => setOn(!on)}
      >
        <View className={slots.field({ class: disabled && "opacity-60" })}>
          {labelPosition === "start" ? (
            <>
              <FormText node={label} className={slots.label()} />
              <View className={slots.cell()}>{control}</View>
            </>
          ) : (
            <>
              <View className={slots.cell()}>{control}</View>
              <FormText node={label} className={slots.label()} />
            </>
          )}
        </View>
      </Pressable>
      <FormText node={description} className={slots.description()} />
      <FormText node={error} className={slots.error()} role="alert" />
    </View>
  );
};

export { Toggle };
