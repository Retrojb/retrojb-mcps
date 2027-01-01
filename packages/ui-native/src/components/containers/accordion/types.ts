import type { AccordionVariants } from "@retrojb/ui-core";
import type { ReactNode } from "react";
import type { ViewProps } from "react-native";

/** Whether one panel or several may be open at once. */
type NativeAccordionType = "single" | "multiple";

/**
 * Props of the native `Accordion`.
 *
 * @public
 */
interface INativeAccordionProps
  extends Omit<ViewProps, "children" | "className">, AccordionVariants {
  /**
   * `multiple` lets several panels be open, `single` keeps at most one.
   *
   * @default multiple
   */
  readonly type?: NativeAccordionType;
  /** The open item values. Give it to control the accordion. */
  readonly value?: readonly string[];
  /** The values open at the start, when uncontrolled. */
  readonly defaultValue?: readonly string[];
  /** Called with the open values after a header is pressed. */
  readonly onValueChange?: (value: string[]) => void;
  /**
   * A line under each item.
   *
   * @default true
   */
  readonly divided?: AccordionVariants["divided"];
  /** The items. */
  readonly children?: ReactNode;
  /** Classes added to the root, merged after the recipe's. */
  readonly className?: string;
}

/**
 * Props of the native `AccordionItem`.
 *
 * @public
 */
interface INativeAccordionItemProps extends Omit<
  ViewProps,
  "children" | "className"
> {
  /** Identifies the item in the accordion's `value`. */
  readonly value: string;
  /** The header. A string is drawn in the header's type role. */
  readonly title: ReactNode;
  /** The panel. A string is drawn in the panel's type role. */
  readonly children?: ReactNode;
  /** Stops the header from opening the panel. */
  readonly disabled?: boolean;
  /** Classes added to the item, merged after the recipe's. */
  readonly className?: string;
  /** Classes added to the header, merged after the recipe's. */
  readonly triggerClassName?: string;
  /** Classes added to the panel, merged after the recipe's. */
  readonly panelClassName?: string;
}

interface INativeAccordionContextValue {
  readonly openValues: readonly string[];
  readonly setItemOpen: (value: string, open: boolean) => void;
  readonly divided: boolean;
}

export type {
  INativeAccordionContextValue,
  INativeAccordionItemProps,
  INativeAccordionProps,
  NativeAccordionType,
};
