"use client";

import {
  type KeyboardEvent,
  type PointerEvent,
  type ReactElement,
  useRef,
  useState,
} from "react";

import { useControllableState } from "../../../hooks/useControllableState";
import { useFieldIds } from "../../../hooks/useFieldIds";
import { sliderStyles } from "./styles";
import type {
  ISliderProps,
  ISliderRangeProps,
  ISliderSingleProps,
} from "./types";

type Pair = [number, number];

const decimalsOf = (n: number): number => {
  const text = String(n);
  const point = text.indexOf(".");
  return point === -1 ? 0 : text.length - point - 1;
};

/**
 * A slider for one value or a range of two. Drag a thumb, press the track,
 * or use the arrow keys; `range` adds a second thumb, and the two cannot
 * cross.
 *
 * @remarks
 * ### Why one component for both modes
 *
 * A single value and a range share the label, the track, the keyboard and
 * the formatting; only the number of thumbs differs. `range` switches the
 * value type from a number to a `[low, high]` pair, and the props are a
 * union so each mode is typed exactly.
 *
 * ### Why the thumbs are not native range inputs
 *
 * Two overlapping `<input type="range">` elements are the usual way to build
 * a range, and both thumbs then fight for the same track and pointer
 * events. Each thumb here is a focusable `role="slider"` element, following
 * the APG Slider and Multi-Thumb Slider patterns, with the value in
 * `aria-valuenow` and the formatted text in `aria-valuetext`. A hidden input
 * per value submits it with a form.
 *
 * ### Why a press on the track moves a thumb
 *
 * A drag is not the only way to set a value (2.5.7): pressing the track
 * moves the nearest thumb there, and every value is reachable from the
 * keyboard.
 *
 * ### When it is a rotation
 *
 * With `min` 0, `max` 360 and a `formatValue` that adds a degree sign, it is
 * a rotation control: the readout and `aria-valuetext` say "90°". It does
 * not wrap from 360 back to 0.
 *
 * @example
 * ```tsx
 * <Slider label="Rotation" min={0} max={360} formatValue={(d) => `${d}°`} />
 * <Slider range label="Price" min={0} max={500} defaultValue={[50, 200]} />
 * ```
 *
 * @a11y Each thumb is a focusable element with `role="slider"`, named by the
 * label (plus "Minimum" or "Maximum" in range mode), with `aria-valuenow`,
 * `aria-valuemin`, `aria-valuemax` and `aria-valuetext` from `formatValue`.
 * In range mode each thumb's min and max are the other thumb's value. Arrow
 * keys change it by `step`, Page Up and Page Down by `largeStep`, Home and End
 * go to the ends. A press on the track moves the nearest thumb, so no drag is
 * needed. Thumbs are 24px with a 2px `--accent` edge and the shared focus
 * outline. `error` sets `aria-invalid`. WCAG 1.3.1, 1.4.3, 1.4.11, 2.1.1,
 * 2.3.3, 2.4.7, 2.4.13, 2.5.7, 2.5.8, 3.3.1, 3.3.2, 4.1.2.
 *
 * @see packages/ui/src/components/forms/slider/SliderSpec.yaml
 * @see apps/retrojb-storybook/src/stories/forms/Slider.stories.tsx
 * @see apps/retrojb-storybook/src/stories/forms/Slider.mdx
 * @see apps/retrojb-storybook/src/stories/forms/accessibilityDocs/SliderAccessibility.mdx
 * @see packages/ui/src/components/forms/numberInput/NumberInputSpec.yaml
 *
 * @public
 */
const Slider = (props: ISliderProps): ReactElement => {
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
    name,
    className,
    "aria-describedby": ariaDescribedBy,
    range: _range,
    value: _value,
    defaultValue: _defaultValue,
    onValueChange: _onValueChange,
    thumbLabels: _thumbLabels,
    ...rest
  } = props as ISliderRangeProps &
    Omit<
      ISliderSingleProps,
      "range" | "value" | "defaultValue" | "onValueChange" | "thumbLabels"
    >;

  const isRange = props.range === true;
  const thumbLabels = (isRange ? props.thumbLabels : undefined) ?? [
    "Minimum",
    "Maximum",
  ];

  /*
   * Both modes are held as a pair. In single mode the first entry is fixed
   * at `min` and only the second is shown, so the fill and the keyboard
   * logic are the same code.
   */
  const toPair = (
    v: number | readonly [number, number] | undefined,
  ): Pair | undefined =>
    v === undefined
      ? undefined
      : typeof v === "number"
        ? [min, v]
        : [v[0], v[1]];

  const [pair, setPair] = useControllableState<Pair>({
    value: toPair(props.value),
    defaultValue: toPair(props.defaultValue) ?? [min, isRange ? max : min],
    onChange: (next) => {
      if (props.range === true) props.onValueChange?.(next);
      else props.onValueChange?.(next[1]);
    },
  });

  const precision = Math.max(decimalsOf(step), decimalsOf(min));
  const snap = (v: number): number => {
    const stepped = min + Math.round((v - min) / step) * step;
    return Number(Math.min(max, Math.max(min, stepped)).toFixed(precision));
  };

  /** Sets thumb `index` to `v`, kept between its neighbour and the ends. */
  const move = (index: 0 | 1, v: number): void => {
    const next: Pair = [pair[0], pair[1]];
    const snapped = snap(v);
    next[index] =
      index === 0
        ? Math.min(snapped, pair[1])
        : Math.max(snapped, isRange ? pair[0] : min);
    if (next[0] !== pair[0] || next[1] !== pair[1]) setPair(next);
  };

  const {
    baseId,
    descriptionId,
    errorId,
    hasDescription,
    hasError,
    describedBy,
  } = useFieldIds({ description, error, "aria-describedby": ariaDescribedBy });
  const labelId = `${baseId}-label`;
  const slots = sliderStyles({ labelHidden, invalid: hasError });

  const controlRef = useRef<HTMLDivElement>(null);
  /*
   * Two separate calls, not `[useRef(), useRef()]`. The React Compiler, which
   * the Storybook app runs, caches an array literal, so hooks inside one ran
   * on the first render only and the next render threw "change in the order
   * of Hooks".
   */
  const lowThumbRef = useRef<HTMLDivElement>(null);
  const highThumbRef = useRef<HTMLDivElement>(null);
  const thumbRefs = [lowThumbRef, highThumbRef] as const;
  const [dragging, setDragging] = useState<0 | 1 | null>(null);

  const percent = (v: number): number =>
    max === min ? 0 : ((v - min) / (max - min)) * 100;

  /** The value under a pointer, from the rail's box, respecting RTL. */
  const valueAt = (clientX: number): number => {
    const rail = controlRef.current?.firstElementChild;
    if (!(rail instanceof HTMLElement)) return min;
    const box = rail.getBoundingClientRect();
    const rtl = getComputedStyle(rail).direction === "rtl";
    const share = Math.min(1, Math.max(0, (clientX - box.left) / box.width));
    return min + (rtl ? 1 - share : share) * (max - min);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>): void => {
    if (disabled || event.button !== 0) return;
    event.preventDefault();
    const v = valueAt(event.clientX);
    // The nearest thumb; ties go to the one the value is moving towards.
    const index: 0 | 1 = !isRange
      ? 1
      : Math.abs(v - pair[0]) < Math.abs(v - pair[1]) ||
          (pair[0] === pair[1] && v < pair[0])
        ? 0
        : 1;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(index);
    move(index, v);
    thumbRefs[index]?.current?.focus();
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>): void => {
    if (dragging !== null) move(dragging, valueAt(event.clientX));
  };

  const endDrag = (): void => {
    setDragging(null);
  };

  const handleKeyDown =
    (index: 0 | 1) =>
    (event: KeyboardEvent<HTMLDivElement>): void => {
      if (disabled) return;
      const current = pair[index];
      const big = largeStep ?? step * 10;
      const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
      const keys: Record<string, number> = {
        ArrowUp: current + step,
        ArrowDown: current - step,
        ArrowRight: current + (rtl ? -step : step),
        ArrowLeft: current + (rtl ? step : -step),
        PageUp: current + big,
        PageDown: current - big,
        Home: index === 1 && isRange ? pair[0] : min,
        End: index === 0 ? pair[1] : max,
      };
      const next = keys[event.key];
      if (next === undefined) return;
      event.preventDefault();
      move(index, next);
    };

  const shown = isRange ? ([0, 1] as const) : ([1] as const);
  const readout = isRange
    ? `${formatValue(pair[0])} – ${formatValue(pair[1])}`
    : formatValue(pair[1]);

  return (
    <div {...rest} className={slots.root({ class: className })}>
      <div className={slots.header()}>
        <span id={labelId} className={slots.label()}>
          {label}
        </span>
        {showValue ? (
          <span aria-hidden="true" className={slots.value()}>
            {readout}
          </span>
        ) : null}
      </div>
      <div
        ref={controlRef}
        data-disabled={disabled}
        className={slots.control()}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div className={slots.rail()}>
          <div className={slots.track()} />
          <div
            className={slots.fill()}
            style={{
              insetInlineStart: `${String(isRange ? percent(pair[0]) : 0)}%`,
              width: `${String(percent(pair[1]) - (isRange ? percent(pair[0]) : 0))}%`,
            }}
          />
          {shown.map((index) => {
            const thumbLabelId = `${baseId}-thumb-${String(index)}`;
            return (
              <div
                key={index}
                ref={thumbRefs[index]}
                role="slider"
                tabIndex={disabled ? -1 : 0}
                aria-labelledby={
                  isRange ? `${labelId} ${thumbLabelId}` : labelId
                }
                aria-describedby={describedBy}
                aria-valuemin={index === 1 && isRange ? pair[0] : min}
                aria-valuemax={index === 0 ? pair[1] : max}
                aria-valuenow={pair[index]}
                aria-valuetext={formatValue(pair[index])}
                aria-orientation="horizontal"
                aria-disabled={disabled || undefined}
                aria-invalid={hasError || undefined}
                onKeyDown={handleKeyDown(index)}
                data-slider-thumb={index}
                className={slots.thumb()}
                style={{ insetInlineStart: `${String(percent(pair[index]))}%` }}
              >
                {isRange ? (
                  <span id={thumbLabelId} className={slots.thumbLabel()}>
                    {thumbLabels[index]}
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
      {hasDescription ? (
        <p id={descriptionId} className={slots.description()}>
          {description}
        </p>
      ) : null}
      {hasError ? (
        <p id={errorId} className={slots.error()}>
          {error}
        </p>
      ) : null}
      {name === undefined
        ? null
        : shown.map((index) => (
            <input
              key={index}
              type="hidden"
              name={name}
              value={pair[index]}
              disabled={disabled}
            />
          ))}
    </div>
  );
};

export { Slider };
