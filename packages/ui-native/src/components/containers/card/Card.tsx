import { type ReactElement, useContext } from "react";

import { Container, OverlaySurfaceContext } from "../container";
import { CardContext } from "./context";
import { cardStyles } from "./styles";
import type { INativeCardProps } from "./types";

/**
 * A bordered surface that groups related content. The native counterpart of
 * the web `Card`. It is a container, so a `DynamicContainer` inside it can
 * answer its width.
 *
 * @public
 */
const Card = ({
  size,
  elevated,
  className,
  children,
  ...props
}: INativeCardProps): ReactElement => {
  const inOverlay = useContext(OverlaySurfaceContext);
  const slots = cardStyles({ size, elevated });
  return (
    <CardContext.Provider value={{ size: size ?? "md" }}>
      <Container
        className={slots.root({
          class: [slots.content(), inOverlay && "shadow-none", className],
        })}
        {...props}
      >
        {children}
      </Container>
    </CardContext.Provider>
  );
};

export { Card };
