import { percentOf, sliderStyles, snapToStep } from "@retrojb/ui-core";
import { type ComponentRef, type ReactElement, useRef } from "react";
import { PanResponder, View } from "react-native";

import { useControlled } from "../../../hooks/useControlled";
import { FormText, present } from "../Text";
import type {
  INativeSliderProps,
  INativeSliderRangeProps,
  INativeSliderSingleProps,
} from "./types";

type Pair = [number, number];

/**
 * A slider with one thumb, or two for a range. The native counterpart of the
 * web `Slider`: a touch or a drag anywhere on the rail moves the nearest thumb,
 * values snap to `step`, and each thumb is `adjustable` to a screen reader,
 * which changes it by a step with its own swipe gesture.
 *
 * @public
 */
const Slider = (props: INativeSliderProps): ReactElement => {
  const {
    label,
    description,
    error,
    min = 0,
    max = 100,
    step = 1,
    largeStep,
    formatValue = String,
    showValue = true,
    labelHidden,
    disabled = false,
    className,
    range: _range,
    value: _value,
    defaultValue: _defaultValue,
    onValueChange: _onValueChange,
    thumbLabels: _thumbLabels,
    ...rest
  } = props as INativeSliderRangeProps &
    Omit<
      INativeSliderSingleProps,
      "range" | "value" | "defaultValue" | "onValueChange" | "thumbLabels"
    >;
  const isRange = props.range === true;
  const thumbLabels = (isRange ? props.thumbLabels : undefined) ?? [
    "Minimum",
    "Maximum",
  ];
  const toPair = (
    v: number | readonly [number, number] | undefined,
  ): Pair | undefined =>
    v === undefined
      ? undefined
      : typeof v === "number"
        ? [min, v]
        : [v[0], v[1]];

  const [pair, setPair] = useControlled<Pair>(
    toPair(props.value),
    toPair(props.defaultValue) ?? [min, isRange ? max : min],
    (next) => {
      if (props.range === true) props.onValueChange?.(next);
      else props.onValueChange?.(next[1]);
    },
  );
  const pairRef = useRef(pair);
  pairRef.current = pair;

  const move = (index: 0 | 1, v: number): void => {
    const current = pairRef.current;
    const next: Pair = [current[0], current[1]];
    const snapped = snapToStep(v, { min, max, step });
    next[index] =
      index === 0
        ? Math.min(snapped, current[1])
        : Math.max(snapped, isRange ? current[0] : min);
    if (next[0] !== current[0] || next[1] !== current[1]) {
      pairRef.current = next;
      setPair(next);
    }
  };

  const rail = useRef<ComponentRef<typeof View>>(null);
  const geometry = useRef({ left: 0, width: 1 });
  const dragging = useRef<0 | 1 | null>(null);
  const valueAt = (pageX: number): number => {
    const { left, width } = geometry.current;
    const share = Math.min(1, Math.max(0, (pageX - left) / width));
    return min + share * (max - min);
  };
  const nearest = (v: number): 0 | 1 => {
    const current = pairRef.current;
    if (!isRange) return 1;
    return Math.abs(v - current[0]) < Math.abs(v - current[1]) ||
      (current[0] === current[1] && v < current[0])
      ? 0
      : 1;
  };

  const responder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => !disabled,
      onMoveShouldSetPanResponder: () => !disabled,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (event) => {
        const startX = event.nativeEvent.pageX;
        rail.current?.measureInWindow((left, _top, width) => {
          geometry.current = { left, width: Math.max(1, width) };
          const v = valueAt(startX);
          dragging.current = nearest(v);
          move(dragging.current, v);
        });
      },
      onPanResponderMove: (_event, gesture) => {
        if (dragging.current !== null) {
          move(dragging.current, valueAt(gesture.moveX));
        }
      },
      onPanResponderRelease: () => {
        dragging.current = null;
      },
      onPanResponderTerminate: () => {
        dragging.current = null;
      },
    }),
  ).current;

  const invalid = present(error);
  const slots = sliderStyles({ labelHidden, invalid });
  const shown = isRange ? ([0, 1] as const) : ([1] as const);
  const readout = isRange
    ? `${formatValue(pair[0])} \u2013 ${formatValue(pair[1])}`
    : formatValue(pair[1]);
  const big = largeStep ?? step * 10;
  const start = isRange ? percentOf(pair[0], min, max) : 0;
  const end = percentOf(pair[1], min, max);
  const name = typeof label === "string" ? label : undefined;

  return (
    <View className={slots.root({ class: className })} {...rest}>
      <View className={slots.header()}>
        {labelHidden === true ? null : (
          <FormText node={label} className={slots.label()} />
        )}
        {showValue ? (
          <FormText
            node={readout}
            className={`${slots.value()} tabular-nums`}
          />
        ) : null}
      </View>
      <View
        {...responder.panHandlers}
        className={slots.control({
          class: ["h-(--control-height-lg)", disabled && "opacity-60"],
        })}
      >
        <View ref={rail} collapsable={false} className={slots.rail()}>
          <View className={slots.track()} />
          <View
            className={slots.fill()}
            style={{
              left: `${String(start)}%`,
              width: `${String(end - start)}%`,
            }}
          />
          {shown.map((index) => (
            <View
              key={index}
              accessible
              accessibilityRole="adjustable"
              accessibilityLabel={
                isRange ? `${name ?? ""} ${thumbLabels[index]}`.trim() : name
              }
              accessibilityState={{ disabled }}
              accessibilityValue={{
                min: index === 1 && isRange ? pair[0] : min,
                max: index === 0 ? pair[1] : max,
                now: pair[index],
                text: formatValue(pair[index]),
              }}
              accessibilityActions={[
                { name: "increment" },
                { name: "decrement" },
              ]}
              onAccessibilityAction={(event) => {
                if (disabled) return;
                const current = pair[index];
                if (event.nativeEvent.actionName === "increment") {
                  move(index, current + step);
                } else if (event.nativeEvent.actionName === "decrement") {
                  move(index, current - step);
                } else if (event.nativeEvent.actionName === "largeIncrement") {
                  move(index, current + big);
                }
              }}
              className={slots.thumb()}
              style={{ left: `${String(percentOf(pair[index], min, max))}%` }}
            />
          ))}
        </View>
      </View>
      <FormText node={description} className={slots.description()} />
      <FormText node={error} className={slots.error()} role="alert" />
    </View>
  );
};

export { Slider };
