import { referenceStyles } from "@retrojb/ui-core";
import { type ReactElement } from "react";
import { Text, View } from "react-native";

import type { INativeReferenceProps } from "./types";

/**
 * A quotation with its source, on the shared `referenceStyles` recipe: a bar on
 * the inline-start edge, the quote, and a muted attribution line.
 *
 * The web `cite` URL is not accepted. A phone has no `<blockquote cite>` for
 * assistive technology to read, so the attribution text is the only citation.
 *
 * @a11y A `View` holding two `Text`s, read top to bottom as the quotation and
 * then the attribution. The leading dash is hidden from the accessibility tree
 * by being drawn in its own `Text` with `aria-hidden`, so it is not read aloud
 * (1.3.1).
 *
 * @see packages/ui/src/components/typography/body/reference/ReferenceSpec.yaml
 *
 * @public
 */
const Reference = ({
  attribution,
  work,
  size,
  className,
  quoteClassName,
  children,
  ...props
}: INativeReferenceProps): ReactElement => {
  const slots = referenceStyles({ size });
  const hasAttribution = attribution != null && attribution !== false;
  const hasWork = work != null && work !== false;

  return (
    <View className={slots.root({ class: className })} {...props}>
      <Text className={slots.quote({ class: quoteClassName })}>{children}</Text>
      {hasAttribution || hasWork ? (
        <Text className={slots.attribution()}>
          <Text aria-hidden>{"\u2014 "}</Text>
          {attribution}
          {hasAttribution && hasWork ? ", " : null}
          {hasWork ? <Text className={slots.work()}>{work}</Text> : null}
        </Text>
      ) : null}
    </View>
  );
};

export { Reference };
