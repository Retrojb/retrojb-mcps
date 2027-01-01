import { buttonStyle, ratingStyles } from "@retrojb/ui-core";
import { type ReactElement, type ReactNode } from "react";
import { Pressable, Text, View } from "react-native";

import { useControlled } from "../../../hooks/useControlled";
import { FormText, present } from "../Text";
import type {
  INativeRatingBaseProps,
  INativeRatingProps,
  INativeRatingStarsProps,
  INativeRatingThumbsProps,
  ThumbsValue,
} from "./types";

const defaultStarLabel = (stars: number): string =>
  stars === 1 ? "1 star" : `${String(stars)} stars`;

/** Glyph sizes for the recipe's `size-5`, `size-6` and `size-8`. */
const STAR_FONT = { sm: 20, md: 24, lg: 32 } as const;
const THUMB_FONT = { sm: 16, md: 20, lg: 24 } as const;

interface IFrameProps {
  readonly base: INativeRatingBaseProps;
  readonly role: "radiogroup" | "toolbar";
  readonly children: (invalid: boolean) => ReactNode;
}

/** The legend, the control and the messages, shared by both variants. */
const Frame = ({ base, role, children }: IFrameProps): ReactElement => {
  const {
    label,
    description,
    error,
    size,
    labelHidden,
    className,
    variant: _variant,
    required: _required,
    disabled: _disabled,
    ...props
  } = base as INativeRatingBaseProps & { readonly variant?: unknown };
  const invalid = present(error);
  const slots = ratingStyles({ size, labelHidden, invalid });
  return (
    <View
      accessibilityRole={role}
      {...(typeof label === "string" ? { accessibilityLabel: label } : {})}
      className={slots.root({ class: className })}
      {...props}
    >
      {labelHidden === true ? null : (
        <FormText node={label} className={slots.legend()} />
      )}
      <View className={slots.body()}>{children(invalid)}</View>
      <FormText node={description} className={slots.description()} />
      <FormText node={error} className={slots.error()} role="alert" />
    </View>
  );
};

const StarsRating = (props: INativeRatingStarsProps): ReactElement => {
  const {
    value: valueProp,
    defaultValue = null,
    onValueChange,
    max = 5,
    formatStarLabel = defaultStarLabel,
    required = false,
    size = "md",
    disabled = false,
  } = props;
  const [value, setValue] = useControlled<number | null>(
    valueProp,
    defaultValue,
    onValueChange,
  );
  return (
    <Frame base={props} role="radiogroup">
      {(invalid) => {
        const slots = ratingStyles({ size, invalid });
        return (
          <View className={slots.row()}>
            {Array.from({ length: max }, (_, index) => {
              const stars = index + 1;
              const checked = value === stars;
              const filled = value !== null && stars <= value;
              return (
                <Pressable
                  key={stars}
                  accessibilityRole="radio"
                  accessibilityLabel={formatStarLabel(stars, max)}
                  accessibilityState={{ checked, disabled }}
                  disabled={disabled}
                  className={slots.star({
                    class: [
                      "items-center justify-center",
                      disabled && "opacity-60",
                    ],
                  })}
                  onPress={() => setValue(checked && !required ? null : stars)}
                >
                  <Text
                    aria-hidden
                    className={slots.starIcon({
                      class: filled && !invalid ? "text-accent" : undefined,
                    })}
                    style={{
                      fontSize: STAR_FONT[size],
                      lineHeight: STAR_FONT[size] + 4,
                    }}
                  >
                    {filled ? "\u2605" : "\u2606"}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        );
      }}
    </Frame>
  );
};

const ThumbsRating = (props: INativeRatingThumbsProps): ReactElement => {
  const {
    value: valueProp,
    defaultValue = null,
    onValueChange,
    upLabel = "Thumbs up",
    downLabel = "Thumbs down",
    size = "md",
    disabled = false,
  } = props;
  const [value, setValue] = useControlled<ThumbsValue | null>(
    valueProp,
    defaultValue,
    onValueChange,
  );
  return (
    <Frame base={props} role="toolbar">
      {(invalid) => {
        const slots = ratingStyles({ size, invalid });
        const thumb = (
          which: ThumbsValue,
          text: string,
          glyph: string,
        ): ReactElement => {
          const pressed = value === which;
          return (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={text}
              accessibilityState={{ selected: pressed, disabled }}
              disabled={disabled}
              className={buttonStyle({
                intent: "secondary",
                size,
                className: [
                  slots.thumb(),
                  "aspect-square items-center justify-center px-0",
                  pressed && "border-accent",
                  disabled && "opacity-60",
                ],
              })}
              onPress={() => setValue(pressed ? null : which)}
            >
              <Text
                aria-hidden
                className={pressed ? "text-accent" : "text-foreground"}
                style={{ fontSize: THUMB_FONT[size] }}
              >
                {glyph}
              </Text>
            </Pressable>
          );
        };
        return (
          <View className={slots.row()}>
            {thumb("up", upLabel, "\u25b2")}
            {thumb("down", downLabel, "\u25bc")}
          </View>
        );
      }}
    </Frame>
  );
};

/**
 * A star rating or a thumbs up and down. The native counterpart of the web
 * `Rating`: stars are `radio`s in a `radiogroup`, and a second press on the
 * chosen star clears it unless `required`. Thumbs are drawn as up and down
 * triangles, because this package has no icon set.
 *
 * @public
 */
const Rating = (props: INativeRatingProps): ReactElement =>
  props.variant === "thumbs" ? (
    <ThumbsRating {...props} />
  ) : (
    <StarsRating {...props} />
  );

export { Rating };
