import { codeStyles } from "@retrojb/ui-core";
import { type ReactElement } from "react";
import { Text } from "react-native";

import type { INativeCodeProps } from "./types";

/**
 * Inline code on the shared `codeStyles` recipe.
 *
 * Inside a `Paragraph` it is a nested `Text`, and React Native draws a nested
 * `Text` with its font and colour but not its border, radius or padding. The
 * chip look is therefore partial there; on its own it gets all of it.
 *
 * @a11y A `Text`. Screen readers read it as text, with no announcement that it
 * is code.
 *
 * @see packages/ui/src/components/typography/body/code/CodeSpec.yaml
 *
 * @public
 */
const Code = ({ className, ...props }: INativeCodeProps): ReactElement => (
  <Text className={codeStyles({ className })} {...props} />
);

export { Code };
