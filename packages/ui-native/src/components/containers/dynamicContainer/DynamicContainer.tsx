import { dynamicContainerStyles } from "@retrojb/ui-core";
import { type ReactElement } from "react";
import { View } from "react-native";

import { useContainerBreakpoint } from "../container";
import type { INativeDynamicContainerProps } from "./types";

/**
 * A flex group that stacks, then lines up in a row. With
 * `responsiveTo="viewport"` the switch is the `sm:` media query, as on the web.
 * With `responsiveTo="container"` it is the width of the nearest `Card` or
 * `Container`, measured, because React Native has no container queries.
 *
 * @public
 */
const DynamicContainer = ({
  direction,
  responsiveTo,
  gap,
  align,
  className,
  children,
  ...props
}: INativeDynamicContainerProps): ReactElement => {
  const wide = useContainerBreakpoint("sm");
  const row =
    direction !== "vertical" &&
    direction !== "horizontal" &&
    responsiveTo === "container" &&
    wide;
  return (
    <View
      className={dynamicContainerStyles({
        direction,
        responsiveTo,
        gap,
        align,
        className: [row ? "flex-row flex-wrap" : undefined, className],
      })}
      {...props}
    >
      {children}
    </View>
  );
};

export { DynamicContainer };
