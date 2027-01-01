import type { AvatarVariants } from "@retrojb/ui-core";
import type { ViewProps } from "react-native";

/**
 * Props of the native `Avatar`.
 *
 * @public
 */
interface INativeAvatarProps
  extends Omit<ViewProps, "children" | "className">, AvatarVariants {
  /** The person's name. It is the accessible name, and the source of the initials. */
  readonly name: string;
  /** The picture's URI. A picture that fails to load falls back to the initials. */
  readonly src?: string;
  /** Overrides the initials, which default to the first and last word of `name`. */
  readonly initials?: string;
  /** Hides the avatar from a screen reader, for one beside a visible name. */
  readonly decorative?: boolean;
  /** Classes added to the avatar, merged after the recipe's. */
  readonly className?: string;
}

export type { INativeAvatarProps };
