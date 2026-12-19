"use client";

import { Star, ThumbsDown, ThumbsUp } from "lucide-react";
import {
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  useState,
} from "react";

import { useControllableState } from "../../../hooks/useControllableState";
import { useFieldIds } from "../../../hooks/useFieldIds";
import { buttonStyle } from "../../actions/Button/styles";
import { Icon } from "../../content/icon";
import { ratingStyles } from "./styles";
import type {
  IRatingBaseProps,
  IRatingProps,
  IRatingStarsProps,
  IRatingThumbsProps,
  ThumbsValue,
} from "./types";

const defaultStarLabel = (stars: number): string =>
  stars === 1 ? "1 star" : `${String(stars)} stars`;

interface IFrameProps {
  readonly base: IRatingBaseProps;
  readonly onKeyDown?: (event: KeyboardEvent<HTMLFieldSetElement>) => void;
  readonly children: (ids: {
    readonly name: string;
    readonly invalid: boolean;
  }) => ReactNode;
}

/** The fieldset, legend, description and error both variants share. */
const Frame = ({ base, onKeyDown, children }: IFrameProps): ReactElement => {
  const {
    label,
    description,
    error,
    required,
    name,
    size,
    labelHidden,
    className,
    "aria-describedby": ariaDescribedBy,
    onKeyDown: callerKeyDown,
    ...props
  } = base;
  const {
    baseId,
    descriptionId,
    errorId,
    hasDescription,
    hasError,
    describedBy,
  } = useFieldIds({ description, error, "aria-describedby": ariaDescribedBy });
  const legendId = `${baseId}-label`;
  const slots = ratingStyles({ size, labelHidden });

  return (
    <fieldset
      {...props}
      aria-labelledby={legendId}
      aria-describedby={describedBy}
      onKeyDown={(event) => {
        callerKeyDown?.(event);
        if (!event.defaultPrevented) onKeyDown?.(event);
      }}
      className={slots.root({ class: className })}
    >
      <legend id={legendId} className={slots.legend()}>
        {label}
        {required === true ? <span aria-hidden="true"> *</span> : null}
      </legend>
      <div className={slots.body()}>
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
        {children({ name: name ?? `${baseId}-name`, invalid: hasError })}
      </div>
    </fieldset>
  );
};

type VariantKey =
  | "variant"
  | "value"
  | "defaultValue"
  | "onValueChange"
  | "max"
  | "formatStarLabel"
  | "upLabel"
  | "downLabel";

/** Strips the variant-only props so the rest can go on the fieldset. */
const baseOf = (
  props: IRatingStarsProps | IRatingThumbsProps,
): IRatingBaseProps => {
  const {
    variant: _variant,
    value: _value,
    defaultValue: _defaultValue,
    onValueChange: _onValueChange,
    max: _max,
    formatStarLabel: _formatStarLabel,
    upLabel: _upLabel,
    downLabel: _downLabel,
    ...base
  } = props as IRatingBaseProps & Record<VariantKey, unknown>;
  return base;
};

const StarsRating = (props: IRatingStarsProps): ReactElement => {
  const {
    value: valueProp,
    defaultValue = null,
    onValueChange,
    max = 5,
    formatStarLabel = defaultStarLabel,
    required,
    size,
    disabled,
    form,
  } = props;
  const [value, setValue] = useControllableState<number | null>({
    value: valueProp,
    defaultValue,
    onChange: onValueChange,
  });
  // The star under the pointer, previewed as the value it would set.
  const [hovered, setHovered] = useState<number | null>(null);
  const shown = hovered ?? value ?? 0;

  /*
   * Home and End jump to the first and last star, as in `RadioGroup`. The
   * arrow keys are the browser's own for a radio group.
   */
  const handleKeyDown = (event: KeyboardEvent<HTMLFieldSetElement>): void => {
    if (event.key !== "Home" && event.key !== "End") return;
    if (!(event.target instanceof HTMLInputElement)) return;
    const radios = Array.from(
      event.currentTarget.querySelectorAll<HTMLInputElement>(
        'input[type="radio"]:enabled',
      ),
    );
    const next = event.key === "Home" ? radios[0] : radios.at(-1);
    if (next === undefined) return;
    event.preventDefault();
    next.focus();
    next.click();
  };

  return (
    <Frame base={baseOf(props)} onKeyDown={handleKeyDown}>
      {({ name, invalid }) => {
        const slots = ratingStyles({ size, invalid });
        return (
          <div
            className={slots.row()}
            onPointerLeave={() => {
              setHovered(null);
            }}
          >
            {Array.from({ length: max }, (_, index) => {
              const stars = index + 1;
              const checked = value === stars;
              /*
               * A press on the chosen star clears the rating, unless one is
               * required. The browser fires no `change` for a radio that is
               * already checked, so this listens for the click.
               */
              const handleClick = (
                event: MouseEvent<HTMLInputElement>,
              ): void => {
                if (checked && required !== true) {
                  event.preventDefault();
                  setValue(null);
                }
              };
              return (
                <label
                  key={stars}
                  className={slots.star()}
                  onPointerEnter={() => {
                    if (disabled !== true) setHovered(stars);
                  }}
                >
                  <input
                    type="radio"
                    name={name}
                    form={form}
                    value={stars}
                    checked={checked}
                    required={required}
                    aria-invalid={invalid || undefined}
                    aria-label={formatStarLabel(stars, max)}
                    className={slots.starInput()}
                    onChange={() => {
                      setValue(stars);
                    }}
                    onClick={handleClick}
                    onKeyDown={(event) => {
                      /*
                       * Space on a radio that is already checked fires no
                       * click and no change, so the clear is handled here.
                       */
                      if (event.key === " " && checked && required !== true) {
                        event.preventDefault();
                        setValue(null);
                      }
                    }}
                  />
                  <Icon
                    icon={Star}
                    data-filled={stars <= shown}
                    className={slots.starIcon()}
                  />
                </label>
              );
            })}
          </div>
        );
      }}
    </Frame>
  );
};

const ThumbsRating = (props: IRatingThumbsProps): ReactElement => {
  const {
    value: valueProp,
    defaultValue = null,
    onValueChange,
    upLabel = "Thumbs up",
    downLabel = "Thumbs down",
    size,
    disabled,
    form,
  } = props;
  const [value, setValue] = useControllableState<ThumbsValue | null>({
    value: valueProp,
    defaultValue,
    onChange: onValueChange,
  });

  return (
    <Frame base={baseOf(props)}>
      {({ name, invalid }) => {
        const slots = ratingStyles({ size, invalid });
        const thumb = (
          which: ThumbsValue,
          label: string,
          icon: typeof ThumbsUp,
        ): ReactElement => {
          const pressed = value === which;
          return (
            <button
              type="button"
              aria-pressed={pressed}
              aria-label={label}
              aria-invalid={invalid || undefined}
              disabled={disabled}
              onClick={() => {
                setValue(pressed ? null : which);
              }}
              className={buttonStyle({
                intent: "secondary",
                iconOnly: true,
                size,
                className: slots.thumb(),
              })}
            >
              <Icon
                icon={icon}
                data-filled={pressed}
                className={slots.thumbIcon()}
              />
            </button>
          );
        };
        return (
          <div className={slots.row()}>
            {thumb("up", upLabel, ThumbsUp)}
            {thumb("down", downLabel, ThumbsDown)}
            <input type="hidden" name={name} form={form} value={value ?? ""} />
          </div>
        );
      }}
    </Frame>
  );
};

/**
 * Lets a user rate something, as a row of stars or as a thumbs up / thumbs
 * down pair. `label` names what is being rated; pressing the chosen star or
 * thumb again clears it.
 *
 * @remarks
 * ### Why the stars are radios
 *
 * Choosing one of five is a radio group's job. Native radios inside a
 * `<fieldset>` give one Tab stop, arrow keys that move and choose, form
 * submission and `required` without any script. Each radio is visually
 * hidden and named "3 stars", and the star drawn beside it is decoration.
 * Home and End are added, as in `RadioGroup`.
 *
 * ### Why the thumbs are toggle buttons
 *
 * Up and down are two opinions, either of which can be taken back, and "no
 * opinion" is the usual state. Two `aria-pressed` buttons say that directly:
 * each is announced as pressed or not, and pressing the pressed one releases
 * it. Only one can be pressed at a time. Each is a Tab stop, as buttons are.
 *
 * ### Why a second press clears
 *
 * A rating given by mistake should be removable without reloading the page.
 * A second press on the chosen star clears it, unless `required` is set; a
 * second press on the pressed thumb releases it.
 *
 * ### When to use `Score` instead
 *
 * `Rating` is input. To show an average or someone else's rating, use
 * `Score`, which draws partial stars and has nothing to operate.
 *
 * @example
 * ```tsx
 * <Rating label="Rate this recipe" onValueChange={save} />
 * <Rating variant="thumbs" label="Was this answer helpful?" />
 * ```
 *
 * @a11y Renders a `<fieldset>` named by the `<legend>` from `label`. Stars:
 * one visually hidden radio per star, named "n stars" by `formatStarLabel`;
 * Tab enters the group, the arrow keys choose, Home and End go to the ends,
 * and Space on the chosen star clears it. Thumbs: two buttons with
 * `aria-pressed`, named by `upLabel` and `downLabel`, operated with Enter or
 * Space. A chosen star or pressed thumb is filled as well as coloured.
 * `error` sets `aria-invalid` on each control. Focus is the shared 2px
 * outline. The stars wrap in a narrow column. WCAG 1.3.1, 1.4.1, 1.4.3,
 * 1.4.10, 1.4.11, 2.1.1, 2.3.3, 2.4.7, 2.4.13,
 * 2.5.5, 2.5.8, 3.3.1, 3.3.2, 4.1.2.
 *
 * @see packages/ui/src/components/forms/rating/RatingSpec.yaml
 * @see apps/retrojb-storybook/src/stories/forms/Rating.stories.tsx
 * @see apps/retrojb-storybook/src/stories/forms/Rating.mdx
 * @see apps/retrojb-storybook/src/stories/forms/accessibilityDocs/RatingAccessibility.mdx
 * @see packages/ui/src/components/content/score/ScoreSpec.yaml
 *
 * @public
 */
const Rating = (props: IRatingProps): ReactElement =>
  props.variant === "thumbs" ? (
    <ThumbsRating {...props} />
  ) : (
    <StarsRating {...props} />
  );

export { Rating };
