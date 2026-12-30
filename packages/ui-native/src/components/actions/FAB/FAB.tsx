import { type ReactElement } from "react";

import { splitTextClasses } from "../../../splitTextClasses";
import { FABButton } from "./FABButton";
import { FABFace } from "./FABFace";
import { FABMenu } from "./FABMenu";
import { fabStyles } from "./styles";
import type { INativeFABMenuProps, INativeFABProps } from "./types";

const isMenu = (props: INativeFABProps): props is INativeFABMenuProps =>
  props.actions !== undefined;

const FABMenuMode = ({
  label,
  icon,
  intent,
  size,
  extended,
  position,
  placement,
  hideFrom: _hideFrom,
  disabled,
  className,
  actions,
  onAction,
  onPress,
}: INativeFABMenuProps): ReactElement => {
  const slots = fabStyles({ intent, size, extended, position, placement });
  const { box, text } = splitTextClasses(slots.button());

  return (
    <FABMenu
      label={label}
      actions={actions}
      {...(onAction ? { onAction } : {})}
      {...(onPress ? { onPress } : {})}
      {...(disabled === undefined ? {} : { disabled })}
      rootClassName={slots.root({ class: className })}
      surfaceClassName={box}
      face={
        <FABFace
          icon={icon}
          label={label}
          textClassName={text}
          {...(intent === undefined ? {} : { intent })}
          {...(size === undefined ? {} : { size })}
          {...(extended === undefined ? {} : { extended })}
        />
      }
    />
  );
};

/**
 * A floating action button for React Native, on the shared `fabStyles` recipe.
 *
 * It runs an action, toggles, or opens a menu, the same three modes as the web
 * `FAB`. Pass `actions` for a menu: a tap runs `onPress` and a long press opens
 * it, on iOS through a SwiftUI `Menu` with `onPrimaryAction` and on Android
 * through a Compose `DropdownMenu`.
 *
 * @remarks
 * ### Why it places itself
 *
 * The web FAB is positioned with CSS `fixed` and logical insets. Here it is
 * absolutely positioned with `--space-4` insets, so a FAB that is a direct child
 * of the screen sits in the corner `placement` names. `hideFrom` is ignored.
 *
 * ### What is not verified
 *
 * It renders on the iOS simulator. The press, long press and menu were not
 * driven, because the simulator cannot be tapped from a script, and nothing
 * was run on Android.
 *
 * @a11y A `Pressable` with `accessibilityRole` button, or togglebutton with the
 * pressed state in `accessibilityState.checked`. `label` is the name. In menu
 * mode on Android the long press is also exposed as a `longpress` accessibility
 * action. Not yet tested with VoiceOver or TalkBack.
 *
 * @see packages/ui/src/components/actions/FAB/FABSpec.yaml
 *
 * @public
 */
const FAB = (props: INativeFABProps): ReactElement =>
  isMenu(props) ? <FABMenuMode {...props} /> : <FABButton {...props} />;

export { FAB };
