"use client";

import { Star } from "lucide-react";
import { type ReactElement } from "react";

import { Icon } from "../icon";
import { scoreStyles } from "./styles";
import type { IScoreProps } from "./types";

const defaultLabel = (value: string, max: number): string =>
  `Rated ${value} out of ${String(max)}`;

const defaultCount = (count: number): string =>
  count === 1 ? "1 review" : `${count.toLocaleString()} reviews`;

/**
 * Shows a score out of five stars, such as an average rating, with partial
 * stars for fractions and an optional count of ratings. It is read-only; for
 * a rating the user gives, use `Rating`.
 *
 * @remarks
 * ### Why the stars are one image
 *
 * Five stars, some partly filled, mean one thing: "4.3 out of 5". So the
 * star row is a single `role="img"` named "Rated 4.3 out of 5", and the
 * stars inside it are hidden. The visible "4.3" is hidden as well, because
 * the name already says it; the count stays as text, read after the name.
 *
 * ### Why the number is shown by default
 *
 * A partial star is hard to read exactly, and the fill is lost in forced
 * colors mode, where the stars take the text colour. The number says the
 * score in text, so it never depends on the drawing (1.4.1).
 *
 * @example
 * ```tsx
 * <Score value={4.3} count={128} />
 * ```
 *
 * @a11y Renders a `<span>` holding a `role="img"` named by `formatLabel`
 * ("Rated 4.3 out of 5"), with the stars and the visible number hidden
 * inside it, and the count as plain text after it. No interaction. Filled
 * stars are solid as well as coloured, and the number states the score in
 * text. WCAG 1.1.1, 1.3.1, 1.4.1, 1.4.3, 1.4.11.
 *
 * @see packages/ui/src/components/content/score/ScoreSpec.yaml
 * @see apps/retrojb-storybook/src/stories/content/Score.stories.tsx
 * @see apps/retrojb-storybook/src/stories/content/Score.mdx
 * @see apps/retrojb-storybook/src/stories/content/accessibilityDocs/ScoreAccessibility.mdx
 * @see packages/ui/src/components/forms/rating/RatingSpec.yaml
 *
 * @public
 */
const Score = ({
  value,
  max = 5,
  count,
  showValue = true,
  precision = 1,
  formatLabel,
  formatCount,
  size,
  className,
  ...props
}: IScoreProps): ReactElement => {
  // Resolved here rather than as destructured defaults, so the props table
  // shows the documented default and not the function's source.
  const label = formatLabel ?? defaultLabel;
  const countText = formatCount ?? defaultCount;
  const clamped = Math.min(
    max,
    Math.max(0, Number.isFinite(value) ? value : 0),
  );
  const text = clamped.toFixed(precision);
  const percent = max > 0 ? (clamped / max) * 100 : 0;
  const slots = scoreStyles({ size });
  const stars = (iconClass: string): ReactElement[] =>
    Array.from({ length: max }, (_, i) => (
      <Icon key={i} icon={Star} className={iconClass} />
    ));

  return (
    <span {...props} className={slots.root({ class: className })}>
      <span role="img" aria-label={label(text, max)} className={slots.stars()}>
        <span className={slots.track()}>{stars(slots.trackIcon())}</span>
        <span
          className={slots.fill()}
          style={{ width: `${String(percent)}%` }}
          data-score-fill=""
        >
          {stars(slots.fillIcon())}
        </span>
      </span>
      {showValue ? (
        <span aria-hidden="true" className={slots.value()}>
          {text}
        </span>
      ) : null}
      {count != null ? (
        <span className={slots.count()}>({countText(count)})</span>
      ) : null}
    </span>
  );
};

export { Score };
