import { type ReactElement } from "react";
import { Text, View } from "react-native";

/**
 * Candidate ways to put a shadow on a native view, side by side, so a
 * screenshot shows which ones draw anything. `shadow-modal` is the strongest
 * role and is used for most rows because the resting `control` shadow is
 * subtle on purpose.
 */
const CANDIDATES: ReadonlyArray<{
  readonly label: string;
  readonly className?: string;
  readonly style?: object;
}> = [
  { label: "shadow-control (token role)", className: "shadow-control" },
  { label: "shadow-modal (token role)", className: "shadow-modal" },
  { label: "shadow-md (Tailwind default)", className: "shadow-md" },
  { label: "shadow-lg (Tailwind default)", className: "shadow-lg" },
  {
    label: "style boxShadow (React Native direct)",
    style: { boxShadow: "0 4px 8px #07050733, 0 16px 32px #0705072e" },
  },
  {
    label: "arbitrary shadow-[0_4px_8px_#07050733]",
    className: "shadow-[0_4px_8px_#07050733]",
  },
];

export const ShadowLab = (): ReactElement => (
  <View className="gap-4 p-2">
    {CANDIDATES.map(({ label, className, style }) => (
      <View key={label} className="flex-row items-center gap-4">
        <View
          className={`h-16 w-24 rounded-control bg-surface-raised-1 ${className ?? ""}`}
          style={style}
        />
        <Text className="flex-1 text-caption text-foreground">{label}</Text>
      </View>
    ))}
  </View>
);
