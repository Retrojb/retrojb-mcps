import type { ReferenceVariants } from "@retrojb/ui-core";
import type { ReactNode } from "react";
import type { ViewProps } from "react-native";

/**
 * Props of the native `Reference`.
 *
 * @public
 */
interface INativeReferenceProps
  extends Omit<ViewProps, "children" | "className">, ReferenceVariants {
  /** The quotation. */
  readonly children: ReactNode;
  /** Who said it. */
  readonly attribution?: ReactNode;
  /** The work it comes from, set in italics after the attribution. */
  readonly work?: ReactNode;
  /** Classes added to the outer view, merged after the recipe's. */
  readonly className?: string;
  /** Classes added to the quotation text. */
  readonly quoteClassName?: string;
}

export type { INativeReferenceProps };
