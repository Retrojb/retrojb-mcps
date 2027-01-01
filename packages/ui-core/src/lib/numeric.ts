/*
 * The number handling `NumberInput` and `Slider` share between the web and
 * native components: how many decimals a step has, reading typed text, and
 * snapping a value to a step inside a range.
 */

/** How many digits follow the decimal point in `n`'s default text. */
const decimalsOf = (n: number): number => {
  const text = String(n);
  const point = text.indexOf(".");
  return point === -1 ? 0 : text.length - point - 1;
};

/**
 * Reads typed text: `null` for an empty field, `undefined` for text that is
 * not a number, and the number otherwise.
 */
const parseNumber = (text: string): number | null | undefined => {
  const trimmed = text.trim();
  if (trimmed === "") return null;
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : undefined;
};

interface IRange {
  readonly min?: number | undefined;
  readonly max?: number | undefined;
  readonly step: number;
}

/**
 * Rounds `n` to the precision of the step and the minimum, then clamps it to
 * the range. It does not snap to the step, only to its decimals: with step 1 a
 * typed 2.5 becomes 3, and with step 0.5 it stays 2.5.
 */
const clampNumber = (n: number, { min, max, step }: IRange): number => {
  const precision = Math.max(
    decimalsOf(step),
    min === undefined ? 0 : decimalsOf(min),
  );
  return Math.min(
    max ?? Number.POSITIVE_INFINITY,
    Math.max(min ?? Number.NEGATIVE_INFINITY, Number(n.toFixed(precision))),
  );
};

/** Snaps `v` to the nearest step from `min`, inside `[min, max]`. */
const snapToStep = (
  v: number,
  { min, max, step }: { min: number; max: number; step: number },
): number => {
  const precision = Math.max(decimalsOf(step), decimalsOf(min));
  const stepped = min + Math.round((v - min) / step) * step;
  return Number(Math.min(max, Math.max(min, stepped)).toFixed(precision));
};

/** Where `v` sits between `min` and `max`, as a percentage. */
const percentOf = (v: number, min: number, max: number): number =>
  max === min ? 0 : ((v - min) / (max - min)) * 100;

export { clampNumber, decimalsOf, parseNumber, percentOf, snapToStep };
