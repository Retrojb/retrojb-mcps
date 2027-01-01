import {
  CONTAINER_BREAKPOINTS,
  type ContainerBreakpoint,
} from "@retrojb/ui-core";
import {
  createContext,
  type ReactElement,
  type ReactNode,
  useContext,
  useState,
} from "react";
import { View, type LayoutChangeEvent, type ViewProps } from "react-native";

/**
 * The width of the nearest container, or `null` outside one or before the
 * first layout.
 *
 * Uniwind 1.14.1 does not answer `@container` and `@md:` (checked on the iOS
 * simulator: a box inside a 360 pt `@container` stayed in its narrow style
 * under `@xs:`), so the native components measure instead. `Card` is a
 * container, as it is on the web.
 */
const ContainerWidthContext = createContext<number | null>(null);

/** The measured width of the nearest `Container`, or `null`. */
const useContainerWidth = (): number | null =>
  useContext(ContainerWidthContext);

/**
 * True when the nearest container is at least as wide as the breakpoint. False
 * outside a container, so the narrow layout is the safe failure, as on the web.
 */
const useContainerBreakpoint = (breakpoint: ContainerBreakpoint): boolean => {
  const width = useContainerWidth();
  return width !== null && width >= CONTAINER_BREAKPOINTS[breakpoint];
};

interface IContainerProps extends ViewProps {
  readonly children?: ReactNode;
}

/**
 * A `View` that measures itself and shares its width with the components
 * inside, the way `@container` does on the web.
 */
const Container = ({
  onLayout,
  children,
  ...props
}: IContainerProps): ReactElement => {
  const [width, setWidth] = useState<number | null>(null);
  const handleLayout = (event: LayoutChangeEvent): void => {
    const next = Math.round(event.nativeEvent.layout.width);
    setWidth((current) => (current === next ? current : next));
    onLayout?.(event);
  };
  return (
    <ContainerWidthContext.Provider value={width}>
      <View {...props} onLayout={handleLayout}>
        {children}
      </View>
    </ContainerWidthContext.Provider>
  );
};

/**
 * True inside a sheet or other overlay. A card in an overlay drops its shadow,
 * as it does on the web inside `data-surface="overlay"`: the overlay is the top
 * surface, so a shadow would read as a second floating layer.
 */
const OverlaySurfaceContext = createContext(false);

export {
  Container,
  ContainerWidthContext,
  OverlaySurfaceContext,
  useContainerBreakpoint,
  useContainerWidth,
};
export type { IContainerProps };
