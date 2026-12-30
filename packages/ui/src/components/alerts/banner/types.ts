import type { AlertLiveness } from "@retrojb/ui-core";
import type { ComponentPropsWithRef, ReactNode } from "react";

import type { BannerVariants } from "./styles";

/**
 * How a banner is announced when it appears. `off` is not announced: right
 * for a notice that is part of the page as it loads. `polite` waits for the
 * screen reader to finish what it is saying; `assertive` interrupts, and is
 * only for something the user must act on now.
 *
 * @public
 */
type BannerLiveness = AlertLiveness;

/**
 * The props of `Banner`. Native attributes pass through to the `<section>`.
 *
 * @public
 */
interface IBannerProps
  extends
    Omit<ComponentPropsWithRef<"section">, "title" | "children">,
    BannerVariants {
  /**
   * The heading. Required: it names the banner's region landmark, and below
   * `md` it is the button that opens the body. Keep it short enough to read
   * on its own, because on a phone it is all that shows until opened.
   */
  readonly title: ReactNode;

  /** The body text under the heading. Collapsed below `md` until opened. */
  readonly children?: ReactNode;

  /**
   * The meaning of the banner: colours the bottom edge, picks the icon and
   * starts the heading with a hidden tone word.
   *
   * @default info
   */
  readonly tone?: BannerVariants["tone"];

  /**
   * Pins the banner to the top of the viewport, above a sticky `AppHeader`.
   *
   * @default true
   */
  readonly sticky?: BannerVariants["sticky"];

  /**
   * Announces the banner when it appears. A live banner renders its content
   * on the client, after its live region exists, so the screen reader
   * notices the change.
   *
   * @default off
   */
  readonly live?: BannerLiveness;

  /**
   * Shows the close button.
   *
   * @default true
   */
  readonly dismissible?: boolean;

  /**
   * Whether the banner is shown. Controlled: pass it with `onOpenChange`.
   * Leave it `undefined` to let the close button hide it.
   */
  readonly open?: boolean;

  /**
   * Whether an uncontrolled banner starts shown.
   *
   * @default true
   */
  readonly defaultOpen?: boolean;

  /**
   * Called with `false` when the close button is pressed. Store it if the
   * banner should stay dismissed across pages.
   */
  readonly onOpenChange?: (open: boolean) => void;

  /**
   * Whether the body starts open below `md`. From `md` up it is always shown.
   *
   * @default false
   */
  readonly defaultExpanded?: boolean;

  /**
   * The close button's accessible name. Override it to translate it.
   *
   * @default Dismiss
   */
  readonly dismissLabel?: string;

  /**
   * The hidden word before the heading. Override it to translate it.
   *
   * @default Note, Success, Caution or Error, by tone
   */
  readonly toneLabel?: string;

  /**
   * The heading level. Use the level that fits the page outline.
   *
   * @default 2
   */
  readonly headingLevel?: 2 | 3 | 4;
}

export type { BannerLiveness, IBannerProps };
