import type { ComponentPropsWithRef, ReactElement, ReactNode } from "react";

import type { TooltipVariants } from "./styles";

/**
 * The side of the trigger a tooltip prefers. `start` and `end` follow the
 * writing direction: `start` is the left in a left-to-right page.
 *
 * @public
 */
type TooltipPlacement = "top" | "bottom" | "start" | "end";

/**
 * The props of `Tooltip`.
 *
 * Native attributes pass through to the bubble, the `role="tooltip"`
 * element, except `children` (the trigger) and `content` (the hint).
 *
 * @public
 */
interface ITooltipProps
  extends
    Omit<ComponentPropsWithRef<"span">, "children" | "content">,
    Omit<TooltipVariants, "side"> {
  /**
   * The hint. Keep it to a short sentence. Plain text and inline formatting
   * only: the bubble closes when focus leaves the trigger, so a link or a
   * button in it could never be reached by keyboard.
   */
  readonly content: ReactNode;

  /**
   * The trigger: one element that can take focus, such as a `Button`.
   * Required, and a single element, because `Tooltip` adds
   * `aria-describedby` (or `aria-labelledby`) to it. It must pass those
   * props through to its DOM element.
   */
  readonly children: ReactElement;

  /**
   * The side of the trigger the bubble prefers. It flips to the opposite
   * side when the preferred side has no room in the viewport.
   *
   * @default top
   */
  readonly placement?: TooltipPlacement;

  /**
   * The meaning of the bubble. `neutral` is a plain hint. `info`, `success`,
   * `caution` and `danger` colour the edge and nubbin, add an icon, and start
   * the spoken text with the tone word, as the alerts do.
   *
   * @default neutral
   */
  readonly tone?: TooltipVariants["tone"];

  /**
   * How the bubble relates to the trigger. `description` adds it to the
   * trigger's `aria-describedby`, read after the trigger's name.
   * `label` puts it in `aria-labelledby`, making it the name: use that for an
   * icon-only button that has no `aria-label` of its own.
   *
   * @default description
   */
  readonly relationship?: "description" | "label";

  /**
   * How long, in milliseconds, the pointer rests on the trigger before the
   * bubble opens. Keyboard focus opens it at once.
   *
   * @default 300
   */
  readonly delay?: number;

  /**
   * Shows or hides the bubble. Leave it `undefined` to let hover, focus and
   * Escape control it.
   */
  readonly open?: boolean;

  /**
   * Whether the bubble starts open, when `open` is not set.
   *
   * @default false
   */
  readonly defaultOpen?: boolean;

  /** Called whenever hover, focus, a tap or Escape opens or closes it. */
  readonly onOpenChange?: (open: boolean) => void;

  /**
   * The hidden word that starts a toned hint, so the tone is announced as
   * well as shown. Override it to translate it.
   *
   * @default Note, Success, Caution or Error, by tone
   */
  readonly toneLabel?: string;

  /** Class for the wrapper around the trigger. `className` goes to the bubble. */
  readonly rootClassName?: string;
}

export type { ITooltipProps, TooltipPlacement };
