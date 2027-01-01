import { avatarStyles, initialsFor } from "@retrojb/ui-core";
import { type ReactElement, useState } from "react";
import { Image, Text, View } from "react-native";

import type { INativeAvatarProps } from "./types";

/**
 * A person's picture, or their initials when there is none. The native
 * counterpart of the web `Avatar`. With no picture and no name it draws a
 * head and shoulders in place of the web's icon, because this package has no
 * icon set.
 *
 * @public
 */
const Avatar = ({
  name,
  src,
  initials,
  decorative = false,
  shape,
  size,
  elevated,
  className,
  ...props
}: INativeAvatarProps): ReactElement => {
  const [failedSrc, setFailedSrc] = useState<string | undefined>(undefined);
  const hidden = decorative || name.trim() === "";
  const showImage = src !== undefined && src !== "" && failedSrc !== src;
  const letters = initialsFor(name, initials);
  const slots = avatarStyles({ shape, size, elevated });

  return (
    <View
      {...(hidden
        ? {
            accessible: false,
            importantForAccessibility: "no-hide-descendants" as const,
            accessibilityElementsHidden: true,
          }
        : {
            accessible: true,
            accessibilityRole: "image" as const,
            accessibilityLabel: name,
          })}
      className={slots.root({
        class: ["items-center justify-center", className],
      })}
      {...props}
    >
      {showImage ? (
        <Image
          source={{ uri: src }}
          resizeMode="cover"
          className={slots.image()}
          onError={() => setFailedSrc(src)}
        />
      ) : letters !== "" ? (
        <Text aria-hidden className={slots.initials()}>
          {letters}
        </Text>
      ) : (
        <View aria-hidden className="size-[60%] items-center">
          <View className="size-[40%] rounded-full bg-foreground-muted" />
          <View className="mt-[6%] h-[40%] w-full rounded-full bg-foreground-muted" />
        </View>
      )}
    </View>
  );
};

export { Avatar };
