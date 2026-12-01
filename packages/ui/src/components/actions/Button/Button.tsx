"use client";

import { LoaderCircle } from "lucide-react";
import { type ReactElement } from "react";

import { Icon } from "../../content/icon";
import { buttonStyle } from "./styles";
import type { IButtonProps } from "./types";

/*
 * Icon size per button size. 16px beside a label at `sm` and `md`, 20px at
 * `lg`. A lone icon is bigger, because it is the whole button.
 */
const LABEL_ICON_SIZE = { sm: "sm", md: "sm", lg: "md" } as const;
const SOLO_ICON_SIZE = { sm: "sm", md: "md", lg: "lg" } as const;

/**
 * Triggers an action on the current page. Defaults to `type="button"`, so it
 * never submits a surrounding form by accident; pass `type="submit"` when that
 * is the intent.
 *
 * @remarks
 * ### Why `type` defaults to `"button"`
 *
 * The HTML default is `"submit"`, so a button dropped inside a form to open a
 * dialog would submit the form instead. That bug only shows up once the button
 * is reused somewhere with a form around it. Pass `type="submit"` explicitly
 * when submitting is what you want.
 *
 * ### Why a button needs a name the type checker can see
 *
 * The props are a union: `text`, or `children`, or `iconOnly` with
 * `aria-label`. Each member requires one way to name the button, so an unnamed
 * button does not compile. `text` stays the plain-string form it always was.
 *
 * ### Why `loading` disables the button
 *
 * A second press while a command runs is the bug `loading` exists to prevent,
 * and `disabled` is the one state every browser enforces. The cost is that a
 * disabled button drops keyboard focus, so move focus somewhere stable when the
 * work finishes. The label stays in the DOM, hidden by opacity, so the width
 * does not change and the accessible name is kept; `loadingLabel` is added to
 * it.
 *
 * ### When to use `Link` instead
 *
 * A button runs an action on the current page. Going to another page is
 * navigation, and `Link` renders the `<a>` that assistive technology announces
 * as a link.
 *
 * @example
 * ```tsx
 * <Button text="Save" type="submit" loading={saving} />
 * <Button startIcon={Plus}>Add event</Button>
 * <Button iconOnly startIcon={Camera} aria-label="Take a photo" />
 * ```
 *
 * @a11y Renders a native `<button>`, named by `text`, `children` or, for an
 * icon-only button, the required `aria-label`. Icons are decorative. Enter and
 * Space activate it, and a disabled or loading button leaves the tab order.
 * `loading` sets `aria-busy` and appends the loading label to the name. Focus
 * is a 2px outline at a 2px offset that survives forced-colors mode. Only size
 * `lg` (48px) meets the 44px target in 2.5.5. WCAG 1.4.1, 1.4.3, 1.4.11, 2.3.3,
 * 2.4.7, 2.4.13, 2.5.5, 2.5.8, 4.1.2.
 *
 * @see packages/ui/src/components/actions/Button/ButtonSpec.yaml
 * @see apps/retrojb-storybook/src/stories/actions/Button.stories.tsx
 * @see apps/retrojb-storybook/src/stories/actions/Button.mdx
 * @see apps/retrojb-storybook/src/stories/actions/accessibilityDocs/ButtonAccessibility.mdx
 * @see packages/ui/src/components/navigation/Link/LinkSpec.yaml
 *
 * @public
 */
const Button = ({
  className,
  text,
  children,
  intent,
  size,
  fullWidth,
  elevated,
  iconOnly = false,
  startIcon,
  endIcon,
  loading = false,
  loadingLabel = "(loading)",
  disabled,
  type = "button",
  ...props
}: IButtonProps): ReactElement => {
  const ariaLabel = props["aria-label"];
  const iconSizes = iconOnly ? SOLO_ICON_SIZE : LABEL_ICON_SIZE;
  const iconSize = iconSizes[size ?? "md"];

  return (
    <button
      type={type}
      className={buttonStyle({
        intent,
        size,
        fullWidth,
        elevated,
        iconOnly,
        className,
      })}
      {...props}
      disabled={disabled === true || loading}
      // `aria-label` replaces the content as the name, so the busy state has to
      // be added to it here for an icon-only button.
      aria-label={
        loading && ariaLabel !== undefined
          ? `${ariaLabel} ${loadingLabel}`
          : ariaLabel
      }
      aria-busy={loading ? true : undefined}
    >
      {/* Opacity, not `invisible`: hidden text would leave the accessible name. */}
      <span
        className={
          loading
            ? "inline-flex items-center gap-(--space-2) opacity-0"
            : "inline-flex items-center gap-(--space-2)"
        }
      >
        {startIcon === undefined ? null : (
          <Icon icon={startIcon} size={iconSize} />
        )}
        {text ?? children}
        {endIcon === undefined ? null : <Icon icon={endIcon} size={iconSize} />}
      </span>
      {loading ? (
        <>
          <span className="absolute inset-0 inline-flex items-center justify-center">
            <Icon
              icon={LoaderCircle}
              size={iconSize}
              className="animate-spin motion-reduce:animate-none"
            />
          </span>
          <span className="sr-only"> {loadingLabel}</span>
        </>
      ) : null}
    </button>
  );
};

export { Button };
