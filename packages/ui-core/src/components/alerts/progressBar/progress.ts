/**
 * What a progress bar knows about its value, resolved once so the web and
 * native components read the same numbers.
 *
 * @public
 */
interface IProgressBarValue {
  /** The value, clamped into `min` to `max`. */
  readonly value: number;
  readonly min: number;
  readonly max: number;
  /** Where `value` sits between `min` and `max`, from 0 to 100. */
  readonly percent: number;
}

/**
 * The default readout: a whole percentage, rounded down.
 *
 * Down rather than to nearest, so 99.6% reads "99%" and "100%" only appears
 * when the work is done. The `toFixed` first absorbs float noise —
 * `(29 / 100) * 100` is 28.999..., which would otherwise floor to 28.
 *
 * @public
 */
const formatPercent = ({ percent }: IProgressBarValue): string =>
  `${String(Math.floor(Number(percent.toFixed(6))))}%`;

/**
 * The clamped position in the range, or `null` for an indeterminate bar.
 *
 * `null`, `undefined` and non-finite numbers are all indeterminate: `NaN`
 * from a failed division is "unknown", not 0%.
 *
 * @public
 */
const resolveProgress = (
  value: number | null | undefined,
  min: number,
  max: number,
): IProgressBarValue | null => {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return null;
  }
  const clamped = Math.min(max, Math.max(min, value));
  return {
    value: clamped,
    min,
    max,
    percent: max > min ? ((clamped - min) / (max - min)) * 100 : 0,
  };
};

export { formatPercent, resolveProgress };
export type { IProgressBarValue };
