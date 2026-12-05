import { View, type ViewProps } from "react-native";

const tones = {
  white: "bg-surface",
  muted: "bg-surface-muted",
  policy: "bg-policy-surface",
  panel: "bg-board-panel",
};

export function Surface({
  tone = "white",
  className = "",
  ...props
}: ViewProps & { tone?: keyof typeof tones }) {
  return (
    <View
      {...props}
      className={`rounded-control ios:corner-squircle ${tones[tone]} ${className}`}
    />
  );
}
