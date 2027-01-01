import { BottomSheet, type SnapPoint } from "@expo/ui";
import { type ReactElement, type ReactNode } from "react";
import { ScrollView, Text, View } from "react-native";
import { useCSSVariable } from "uniwind";

import { useControlled } from "../../hooks/useControlled";
import { splitTextClasses } from "../../splitTextClasses";
import { OverlaySurfaceContext } from "./container";

interface ISheetProps {
  readonly open?: boolean | undefined;
  readonly defaultOpen?: boolean | undefined;
  readonly onOpenChange?: ((open: boolean) => void) | undefined;
  readonly dismissOnBackdropClick?: boolean | undefined;
  readonly title?: ReactNode;
  readonly accessibilityLabel?: string | undefined;
  readonly snapPoints?: SnapPoint[] | undefined;
  readonly children?: ReactNode;
  /** The recipe's panel classes, with the caller's merged after. */
  readonly panelClassName: string;
  /** The recipe's title classes. */
  readonly titleClassName: string;
}

/**
 * The bottom sheet behind `Drawer` and `Modal`: Expo UI's `BottomSheet`, with
 * the overlay surface colour as its background, a title and a panel.
 *
 * With snap points the panel scrolls, because the sheet then has a definite
 * height. Without them the sheet opens at the platform's default height.
 */
const Sheet = ({
  open,
  defaultOpen = false,
  onOpenChange,
  dismissOnBackdropClick = true,
  title,
  accessibilityLabel,
  snapPoints,
  children,
  panelClassName,
  titleClassName,
}: ISheetProps): ReactElement => {
  const [isOpen, setOpen] = useControlled(open, defaultOpen, onOpenChange);
  const overlay = useCSSVariable("--color-surface-overlay");
  const { box: panelBox } = splitTextClasses(panelClassName);
  const { box: titleBox, text: titleText } = splitTextClasses(titleClassName);

  const content = (
    <>
      {title == null ? null : typeof title === "string" ? (
        <Text
          accessibilityRole="header"
          className={`${titleBox} ${titleText}`.trim()}
        >
          {title}
        </Text>
      ) : (
        title
      )}
      {children}
    </>
  );

  return (
    <BottomSheet
      isPresented={isOpen}
      onDismiss={() => setOpen(false)}
      {...(snapPoints === undefined ? {} : { snapPoints })}
      shouldDismissOnClickOutside={dismissOnBackdropClick}
      shouldDismissOnBackPress={dismissOnBackdropClick}
      {...(typeof overlay === "string" ? { containerColor: overlay } : {})}
    >
      <OverlaySurfaceContext.Provider value>
        {snapPoints === undefined ? (
          <View
            accessibilityViewIsModal
            {...(accessibilityLabel === undefined
              ? {}
              : { accessibilityLabel })}
            className={panelBox}
          >
            {content}
          </View>
        ) : (
          <ScrollView
            accessibilityViewIsModal
            {...(accessibilityLabel === undefined
              ? {}
              : { accessibilityLabel })}
            contentContainerClassName={panelBox}
          >
            {content}
          </ScrollView>
        )}
      </OverlaySurfaceContext.Provider>
    </BottomSheet>
  );
};

export { Sheet };
export type { ISheetProps };
