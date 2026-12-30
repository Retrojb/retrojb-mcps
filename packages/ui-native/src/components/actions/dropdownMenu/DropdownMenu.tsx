import { type ReactElement } from "react";

import { Button } from "../Button";
import { Menu } from "./Menu";
import type { INativeDropdownMenuProps } from "./types";

/**
 * A `Button` that opens a `Menu`: the same pair as the web `DropdownMenu`.
 *
 * @remarks
 * `align`, `density`, `open`, `onOpenChange` and `iconOnly` are not accepted.
 * The system places the popup, iOS has no API to open or observe it, and the
 * icon story for `Button` is not decided. See the spec's `native` section.
 *
 * The `Button` has no `onPress` of its own: the menu takes the press. Its haptic
 * and pressed fill may therefore not play, which is not yet checked on a device.
 *
 * @a11y A `Button` inside the system menu trigger. `label` names it. Not yet
 * tested with VoiceOver or TalkBack.
 *
 * @see packages/ui/src/components/actions/dropdownMenu/DropdownMenuSpec.yaml
 *
 * @public
 */
const DropdownMenu = ({
  label,
  actions,
  onAction,
  title,
  intent = "secondary",
  size,
  disabled,
  className,
  trigger,
  buttonProps,
  testID,
}: INativeDropdownMenuProps): ReactElement => (
  <Menu
    actions={disabled ? [] : actions}
    {...(onAction === undefined ? {} : { onAction })}
    {...(title === undefined ? {} : { title })}
    {...(testID === undefined ? {} : { testID })}
  >
    {trigger ?? (
      <Button
        accessibilityLabel={label}
        intent={intent}
        {...(size === undefined ? {} : { size })}
        {...(disabled === undefined ? {} : { disabled })}
        {...(className === undefined ? {} : { className })}
        {...buttonProps}
      >
        {label}
      </Button>
    )}
  </Menu>
);

export { DropdownMenu };
