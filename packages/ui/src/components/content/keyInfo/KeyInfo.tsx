"use client";

import { createContext, type ReactElement, useContext } from "react";

import { keyInfoStyles } from "./styles";
import type { IKeyInfoListProps, IKeyInfoProps } from "./types";

/** `true` inside a `KeyInfoList`, so each key renders as an `<li>`. */
const InListContext = createContext(false);

/**
 * A coloured marker and the words it stands for: a key in a map or chart
 * legend, a labelled metric, or a presence status. The label carries the
 * meaning, so the marker can be any tone or palette colour.
 *
 * @remarks
 * ### Why the label is required and the marker is hidden
 *
 * A colour has no name a screen reader can read, and many people cannot tell
 * two colours apart. So the marker is decorative (`aria-hidden`) and the
 * label says what it means ("Flood zone", "Online"). In a legend, vary
 * `marker` as well as the colour, so the key also works in greyscale (1.4.1).
 *
 * ### Why presence is text, not a live region
 *
 * A presence key states someone's status where it is shown. If a status
 * changes while the page is open and the user must know, announce it
 * separately; turning every presence dot into a live region would speak on
 * every change in a long list.
 *
 * ### When to use `Tag` instead
 *
 * A tag labels the thing it sits on ("Draft"). A key explains what a colour
 * means somewhere else, in a map, a chart or a list of people.
 *
 * @example
 * ```tsx
 * <KeyInfoList label="Flood risk">
 *   <KeyInfo label="High" tone="danger" marker="square" />
 *   <KeyInfo label="Medium" tone="caution" marker="dot" />
 * </KeyInfoList>
 * <KeyInfo variant="metric" label="Open tickets" value="128" tone="info" />
 * <KeyInfo variant="presence" label="Online" tone="success" />
 * ```
 *
 * @a11y Renders a `<span>`, or an `<li>` inside a `KeyInfoList`, whose text is
 * `label` then `value`. The marker is `aria-hidden`, so the text carries the
 * meaning, and its shape can vary so colour is not the only cue. Every tone
 * and palette colour clears 3:1 against all six surfaces in both themes, and
 * forced-colors mode draws the marker's edge in `CanvasText`. No interaction.
 * `KeyInfoList` is a `<ul>` named by its required `label`. WCAG 1.1.1, 1.3.1,
 * 1.4.1, 1.4.3, 1.4.11, 4.1.2.
 *
 * @see packages/ui/src/components/content/keyInfo/KeyInfoSpec.yaml
 * @see apps/retrojb-storybook/src/stories/content/KeyInfo.stories.tsx
 * @see apps/retrojb-storybook/src/stories/content/KeyInfo.mdx
 * @see apps/retrojb-storybook/src/stories/content/accessibilityDocs/KeyInfoAccessibility.mdx
 * @see packages/ui/src/components/content/tag/TagSpec.yaml
 *
 * @public
 */
const KeyInfo = ({
  label,
  value,
  variant,
  marker,
  tone,
  color,
  className,
  ...props
}: IKeyInfoProps): ReactElement => {
  const inList = useContext(InListContext);
  const slots = keyInfoStyles({ variant, marker, tone, color });
  const Root = inList ? "li" : "span";
  const isMetric = variant === "metric";

  return (
    <Root
      className={slots.root({ class: className })}
      {...(props as Record<string, unknown>)}
    >
      <span aria-hidden="true" className={slots.marker()} />
      {isMetric ? (
        <span className={slots.text()}>
          <span className={slots.label()}>{label}</span>
          {value != null && value !== false ? (
            <span className={slots.value()}>{value}</span>
          ) : null}
        </span>
      ) : (
        <span className={slots.label()}>{label}</span>
      )}
    </Root>
  );
};

/**
 * A labelled list of `KeyInfo` keys, such as a map or chart legend. Renders a
 * `<ul>` named by `label`; each key inside it is an `<li>`.
 *
 * @public
 */
const KeyInfoList = ({
  label,
  orientation,
  className,
  children,
  ...props
}: IKeyInfoListProps): ReactElement => {
  const slots = keyInfoStyles({ orientation });

  return (
    <InListContext value={true}>
      <ul
        aria-label={label}
        className={slots.list({ class: className })}
        {...props}
      >
        {children}
      </ul>
    </InListContext>
  );
};

export { KeyInfo, KeyInfoList };
