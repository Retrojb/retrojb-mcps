/*
 * The native layer of the `CodeBlock` recipe.
 *
 * A code block scrolls sideways, which on the web is `overflow-x-auto` on the
 * `<pre>`. Here it is a horizontal `ScrollView`: the frame (border, fill,
 * radius) sits on the scroller and clips to its corners, and the padding moves
 * to the content container so the code scrolls under the frame and not under a
 * padded gutter.
 */
import { codeBlockStyles as codeBlockCoreStyles, tv } from "@retrojb/ui-core";

const codeBlockStyles = tv({
  extend: codeBlockCoreStyles,
  slots: {
    root: "overflow-hidden p-0",
    content: "p-(--space-4)",
  },
});

export { codeBlockStyles };
