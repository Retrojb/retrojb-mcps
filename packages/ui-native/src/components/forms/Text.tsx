import { type ReactElement, type ReactNode } from "react";
import { Text } from "react-native";

import { isTextContent } from "../../utils/isTextContent";

interface IFormTextProps {
  readonly node: ReactNode;
  readonly className: string;
  readonly role?: "alert" | undefined;
}

/**
 * Draws a label, description or error. A string or number goes in a `Text`
 * with the recipe's classes; any other node is returned as it is, and styles
 * itself, because React Native has no text inheritance to fall back on.
 */
const FormText = ({
  node,
  className,
  role,
}: IFormTextProps): ReactElement | null => {
  if (node == null || node === false) return null;
  if (!isTextContent(node)) return <>{node}</>;
  return (
    <Text
      className={className}
      {...(role === "alert"
        ? { accessibilityLiveRegion: "polite" as const }
        : {})}
    >
      {node}
    </Text>
  );
};

/** True when a label, description or error node has something to draw. */
const present = (node: ReactNode): boolean => node != null && node !== false;

export { FormText, present };
