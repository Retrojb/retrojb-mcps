import { formatPercent, resolveProgress } from "@retrojb/ui-core";
import { type ReactElement } from "react";
import { Text, View } from "react-native";

import { Indicator } from "./Indicator";
import { progressBarStyles } from "./styles";
import type { INativeProgressBarProps } from "./types";

/**
 * A labelled progress bar, determinate or indeterminate, on the shared
 * `progressBarStyles` recipe with a native layer.
 *
 * @remarks
 * The bar is one accessibility element named by `label`, with its value in
 * `accessibilityValue`, so VoiceOver and TalkBack read "Uploading, 40 percent"
 * as one thing. Without a value, no `now` is given and the bar is
 * indeterminate in the platforms' terms as well.
 *
 * `labelHidden` keeps the label as the accessible name and draws nothing. The
 * web hides it with `sr-only`, which has no counterpart here.
 *
 * @a11y A `View` with `accessibilityRole` progressbar, `accessibilityLabel` and
 * `accessibilityValue` (`min`, `max`, `now`, `text`). Not yet tested with
 * VoiceOver or TalkBack. Tone is not the message (1.4.1): say "Upload failed"
 * in the label, the value text or the description as well.
 *
 * @see packages/ui/src/components/alerts/progressBar/ProgressBarSpec.yaml
 *
 * @public
 */
const ProgressBar = ({
  label,
  description,
  value,
  min = 0,
  max = 100,
  valueText,
  showValue = false,
  formatValue,
  size,
  tone,
  fullWidth,
  labelHidden,
  className,
  rootClassName,
  ...props
}: INativeProgressBarProps): ReactElement => {
  const lower = Number.isFinite(min) ? min : 0;
  const upper = Math.max(lower, Number.isFinite(max) ? max : 100);
  const progress = resolveProgress(value, lower, upper);
  const indeterminate = progress === null;
  const formatted =
    progress === null ? null : (formatValue ?? formatPercent)(progress);
  const readout = showValue && formatted !== null;
  const text =
    valueText ??
    (formatValue !== undefined ? (formatted ?? undefined) : undefined);

  const slots = progressBarStyles({
    size,
    tone,
    fullWidth,
    labelHidden,
    showValue: readout,
    indeterminate,
  });

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{
        min: progress?.min ?? lower,
        max: progress?.max ?? upper,
        ...(progress === null ? {} : { now: progress.value }),
        ...(text === undefined ? {} : { text }),
      }}
      {...(description === undefined ? {} : { accessibilityHint: description })}
      className={slots.root({ class: rootClassName })}
      {...props}
    >
      {labelHidden ? null : (
        <View className={slots.header()}>
          <Text aria-hidden className={slots.label()}>
            {label}
          </Text>
          {readout ? (
            <Text aria-hidden className={slots.value()}>
              {formatted}
            </Text>
          ) : null}
        </View>
      )}
      <View aria-hidden className={slots.track({ class: className })}>
        {progress === null ? (
          <Indicator className={slots.indicator()} />
        ) : (
          <View
            className={slots.indicator()}
            style={{ width: `${Number(progress.percent.toFixed(4))}%` }}
          />
        )}
      </View>
      {description === undefined ? null : (
        <Text aria-hidden className={slots.description()}>
          {description}
        </Text>
      )}
    </View>
  );
};

export { ProgressBar };
