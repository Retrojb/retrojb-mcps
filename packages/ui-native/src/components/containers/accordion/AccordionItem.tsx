import { type ReactElement } from "react";
import { Pressable, Text, View } from "react-native";

import { splitTextClasses } from "../../../splitTextClasses";
import { isTextContent } from "../../../utils/isTextContent";
import { useAccordionContext } from "./context";
import { accordionStyles } from "./styles";
import type { INativeAccordionItemProps } from "./types";

const isText = (node: unknown): node is string | number =>
  typeof node === "string" || typeof node === "number";

/**
 * One header and the panel it opens. Throws outside an `Accordion`.
 *
 * @public
 */
const AccordionItem = ({
  value,
  title,
  children,
  disabled = false,
  triggerClassName,
  panelClassName,
  className,
  ...props
}: INativeAccordionItemProps): ReactElement => {
  const context = useAccordionContext("AccordionItem");
  const slots = accordionStyles({ divided: context.divided });
  const open = context.openValues.includes(value);
  const { box: triggerBox, text: triggerText } = splitTextClasses(
    slots.trigger({ class: triggerClassName }),
  );
  const { box: panelBox, text: panelText } = splitTextClasses(
    slots.panel({ class: panelClassName }),
  );

  return (
    <View className={slots.item({ class: className })} {...props}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={isText(title) ? String(title) : undefined}
        accessibilityState={{ expanded: open, disabled }}
        disabled={disabled}
        className={triggerBox}
        onPress={() => context.setItemOpen(value, !open)}
      >
        <View className={slots.triggerRow()}>
          {isText(title) ? (
            <Text className={`min-w-0 flex-1 ${triggerText}`}>{title}</Text>
          ) : (
            <View className="min-w-0 flex-1">{title}</View>
          )}
          <Text aria-hidden className={slots.chevron()}>
            {open ? "\u25b2" : "\u25bc"}
          </Text>
        </View>
      </Pressable>
      {open ? (
        <View className={panelBox}>
          {isTextContent(children) ? (
            <Text className={panelText}>{children}</Text>
          ) : (
            children
          )}
        </View>
      ) : null}
    </View>
  );
};

export { AccordionItem };
