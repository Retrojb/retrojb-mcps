import type { LucideIcon } from "lucide-react";
import type { ComponentPropsWithRef, ReactNode } from "react";
import type { ButtonVariants } from "./styles";

/**
 * What every `Button` takes: a native `<button>`'s props, the variants, and the
 * pending state. The label, the icons and `iconOnly` are in the three props
 * types below, which decide how the button gets its accessible name.
 *
 * @remarks
 * `children` is taken out of the native props and declared by the label
 * variants, so a button with neither `text` nor `children` is a type error.
 * `iconOnly` is taken out of the variants and declared by those same types as
 * the discriminant.
 *
 * @public
 */
interface IButtonBaseProps
  extends
    Omit<ComponentPropsWithRef<"button">, "children">,
    Omit<ButtonVariants, "iconOnly"> {
  /**
   * Visual weight. Use `danger` only for actions that destroy data.
   *
   * @default primary
   */
  readonly intent?: ButtonVariants["intent"];

  /**
   * Height: 32px (`sm`), 40px (`md`) or 48px (`lg`). Only `lg` meets the 44px
   * target in WCAG 2.5.5. An `iconOnly` button is square at the same size.
   *
   * @default md
   */
  readonly size?: ButtonVariants["size"];

  /**
   * Stretches the button to the width of its container.
   *
   * @default false
   */
  readonly fullWidth?: ButtonVariants["fullWidth"];

  /**
   * Gives the button a resting shadow (`shadow-control`) that lifts on hover
   * and drops on press. Has no effect on `intent="ghost"` or a disabled
   * button.
   *
   * @remarks
   * Decoration only. The shadow is removed in forced-colors mode, and the
   * button's border and fill are what identify it.
   *
   * @default false
   */
  readonly elevated?: ButtonVariants["elevated"];

  /**
   * Marks the button as busy while a command or upload runs. It sets
   * `aria-busy`, disables the button, hides the label and draws a spinner in
   * its place at the same width, and adds `loadingLabel` to the accessible
   * name.
   *
   * @remarks
   * Disabling is deliberate: it stops a second press. A disabled button drops
   * keyboard focus, so move focus to something stable when the work finishes.
   *
   * @default false
   */
  readonly loading?: boolean;

  /**
   * The announced busy state, appended to the accessible name while `loading`.
   * Override it to translate it.
   *
   * @default (loading)
   */
  readonly loadingLabel?: string;

  /**
   * The native button type. The HTML default is `"submit"`, so `Button` changes
   * it to `"button"`; pass `"submit"` when the button should submit a form.
   *
   * @default button
   */
  type?: ComponentPropsWithRef<"button">["type"];
}

/**
 * A button labelled by `text`, optionally with an icon at either end.
 *
 * @public
 */
interface IButtonTextProps extends IButtonBaseProps {
  /**
   * The visible label. It is also the button's accessible name, which is why a
   * button needs either this or `children`.
   */
  readonly text: string;

  /** Not allowed with `text`: pass one or the other. */
  readonly children?: never;

  /**
   * Not an icon-only button. Set it to `true` for a button that is only an
   * icon, which then needs `aria-label`.
   *
   * @default false
   */
  readonly iconOnly?: false;

  /** A Lucide icon before the label, drawn decoratively. */
  readonly startIcon?: LucideIcon;

  /** A Lucide icon after the label, drawn decoratively. */
  readonly endIcon?: LucideIcon;
}

/**
 * A button labelled by its content, optionally with an icon at either end.
 *
 * @public
 */
interface IButtonChildrenProps extends IButtonBaseProps {
  /**
   * The label, as content. Use it when the label is not a plain string, such as
   * text with emphasis. It is the button's accessible name.
   */
  readonly children: ReactNode;

  /** Not allowed with `children`: pass one or the other. */
  readonly text?: never;

  /**
   * Not an icon-only button. Set it to `true` for a button that is only an
   * icon, which then needs `aria-label`.
   *
   * @default false
   */
  readonly iconOnly?: false;

  /** A Lucide icon before the label, drawn decoratively. */
  readonly startIcon?: LucideIcon;

  /** A Lucide icon after the label, drawn decoratively. */
  readonly endIcon?: LucideIcon;
}

/**
 * A square button that is only an icon, named by `aria-label`.
 *
 * @remarks
 * `aria-label` is required by the type, as `label` is on a meaningful `Icon`.
 * The icon stays decorative, so the name sits on the element that is focused
 * and operated.
 *
 * @public
 */
interface IButtonIconOnlyProps extends IButtonBaseProps {
  /** Draws a square button that holds only `startIcon`. */
  readonly iconOnly: true;

  /** The icon to draw, a Lucide icon component. */
  readonly startIcon: LucideIcon;

  /**
   * The button's accessible name. Required, because there is no visible text
   * to take it from (WCAG 4.1.2).
   */
  readonly "aria-label": string;

  /** Not allowed with `iconOnly`: the icon is the whole button. */
  readonly endIcon?: never;

  /** Not allowed with `iconOnly`: name the button with `aria-label`. */
  readonly text?: never;

  /** Not allowed with `iconOnly`: name the button with `aria-label`. */
  readonly children?: never;
}

/**
 * The props of `Button`: a button with `text`, a button with `children`, or an
 * icon-only button with `aria-label`.
 *
 * A type alias rather than an interface because it is a union. Each member
 * requires exactly one way to name the button, so an unnamed button is a type
 * error.
 *
 * @public
 */
type IButtonProps =
  IButtonTextProps | IButtonChildrenProps | IButtonIconOnlyProps;

export type {
  IButtonBaseProps,
  IButtonChildrenProps,
  IButtonIconOnlyProps,
  IButtonProps,
  IButtonTextProps,
};
