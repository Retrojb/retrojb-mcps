import { Children, type ReactNode } from "react";

/**
 * True when every child is a string or a number, which includes
 * `Presses: {count}`, a JSX expression that arrives as an array of strings.
 * React Native throws when such text is not inside a `Text`, so a component
 * that wraps its string children checks with this rather than with
 * `typeof children === "string"`.
 */
export const isTextContent = (children: ReactNode): boolean => {
  const nodes = Children.toArray(children);
  return (
    nodes.length > 0 &&
    nodes.every((node) => typeof node === "string" || typeof node === "number")
  );
};
