"use client";

import { type ReactElement } from "react";

import { presenceIndicatorStyles } from "./styles";
import type { IPresenceIndicatorProps } from "./types";

/**
 * Shows whether someone is online, offline or viewing the same thing now, as
 * a coloured dot with a label beside it. The label is required and carries
 * the state; the dot only reinforces it.
 *
 * @remarks
 * ### Why the dot is hidden
 *
 * The label already says the state, so the dot is `aria-hidden` and a
 * screen reader reads "Online" once. A screen reader user never depends on
 * the colour.
 *
 * ### Why it is not a live region
 *
 * Presence changes often, for many people at once. Announcing each change
 * would talk over whatever the user is doing. The current state is read
 * when the user reaches the indicator; an app that needs to announce one
 * change, such as "Ada joined", should do that itself.
 *
 * ### Why `viewing` is blue
 *
 * Online and offline are about the connection; viewing is about the page.
 * Blue is not a success or error colour, so it is not mistaken for either.
 * It uses `--information`.
 *
 * @example
 * ```tsx
 * <PresenceIndicator status="online" label="Online" />
 * <PresenceIndicator status="viewing" label="Viewing now" size="sm" />
 * ```
 *
 * @a11y Renders a `<span>` with a decorative, `aria-hidden` dot and the
 * label as text, so the state is read as words and is never carried by
 * colour alone. No interaction. Each dot clears 3:1 against every surface
 * in both themes, and in forced colors mode it takes the text colour. WCAG
 * 1.3.1, 1.4.1, 1.4.3, 1.4.11.
 *
 * @see packages/ui/src/components/content/presenceIndicator/PresenceIndicatorSpec.yaml
 * @see apps/retrojb-storybook/src/stories/content/PresenceIndicator.stories.tsx
 * @see apps/retrojb-storybook/src/stories/content/PresenceIndicator.mdx
 * @see apps/retrojb-storybook/src/stories/content/accessibilityDocs/PresenceIndicatorAccessibility.mdx
 *
 * @public
 */
const PresenceIndicator = ({
  status,
  label,
  size,
  className,
  ...props
}: IPresenceIndicatorProps): ReactElement => {
  const slots = presenceIndicatorStyles({ status, size });
  return (
    <span
      {...props}
      data-status={status}
      className={slots.root({ class: className })}
    >
      <span aria-hidden="true" className={slots.dot()} />
      <span className={slots.label()}>{label}</span>
    </span>
  );
};

export { PresenceIndicator };
