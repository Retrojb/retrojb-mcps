import type { ComponentPropsWithRef } from "react";
import type { HeadingLevel, HeadingSize } from "@retrojb/ui-core";
import type { HeadingVariants } from "./styles";

/**
 * The props every named heading shares.
 *
 * `h1` props stand in for all six levels: every `<h1>`–`<h6>` has the same
 * attributes and the same `HTMLHeadingElement` interface, so the ref is typed
 * correctly whichever `level` is rendered.
 */
interface IHeadingProps extends ComponentPropsWithRef<"h1">, HeadingVariants {
  /** The rendered element, `<h1>`–`<h6>`. Each component documents its default. */
  readonly level?: HeadingLevel;
}

/** Internal: what `HeadingBase` needs once a component has resolved its classes. */
interface IHeadingBaseProps extends Omit<IHeadingProps, "size" | "level"> {
  readonly level: HeadingLevel;
}

export type { HeadingLevel, HeadingSize, IHeadingBaseProps, IHeadingProps };
