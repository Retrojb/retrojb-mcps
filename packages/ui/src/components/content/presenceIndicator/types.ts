import type { ComponentPropsWithRef, ReactNode } from "react";

import type { PresenceIndicatorVariants } from "./styles";

/**
 * A person's presence: `online` (green), `offline` (red) or `viewing` the
 * same thing as the user right now (blue).
 *
 * @public
 */
type PresenceStatus = NonNullable<PresenceIndicatorVariants["status"]>;

/**
 * The props of `PresenceIndicator`. Native attributes pass through to the
 * root `<span>`.
 *
 * @public
 */
interface IPresenceIndicatorProps
  extends
    Omit<ComponentPropsWithRef<"span">, "children">,
    PresenceIndicatorVariants {
  /**
   * The state. `online` and `offline` say whether the person is connected;
   * `viewing` says they are looking at the same page or item now.
   */
  readonly status: PresenceStatus;

  /**
   * The text beside the dot, such as "Online" or "Viewing now". Required:
   * the dot's colours differ by hue only, so the words are what carry the
   * state (1.4.1).
   */
  readonly label: ReactNode;

  /**
   * Dot and text size: an 8px dot with `body-sm`, or a 10px dot with
   * `body-md`.
   *
   * @default md
   */
  readonly size?: PresenceIndicatorVariants["size"];
}

export type { IPresenceIndicatorProps, PresenceStatus };
