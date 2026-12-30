import { type ReactElement } from "react";
import { ScrollView, Text } from "react-native";

import { splitTextClasses } from "../../../../splitTextClasses";
import { codeBlockStyles } from "./styles";
import type { INativeCodeBlockProps } from "./types";

/**
 * A block of code that scrolls sideways instead of wrapping, on the shared
 * `codeBlockStyles` recipe with a native layer.
 *
 * @a11y A horizontal `ScrollView` named by `label`, with the code in one
 * `Text`. The text is `selectable`, so it can be copied. VoiceOver and TalkBack
 * scroll it with their own gestures; there is no focus ring to draw (2.1.1).
 *
 * @see packages/ui/src/components/typography/body/code/CodeBlockSpec.yaml
 *
 * @public
 */
const CodeBlock = ({
  label,
  className,
  codeClassName,
  children,
  ...props
}: INativeCodeBlockProps): ReactElement => {
  const slots = codeBlockStyles();
  const { box, text } = splitTextClasses(slots.root({ class: className }));

  return (
    <ScrollView
      horizontal
      accessible
      aria-label={label}
      className={box}
      contentContainerClassName={slots.content()}
      {...props}
    >
      <Text
        selectable
        className={slots.code({ class: `${text} ${codeClassName ?? ""}` })}
      >
        {children}
      </Text>
    </ScrollView>
  );
};

export { CodeBlock };
