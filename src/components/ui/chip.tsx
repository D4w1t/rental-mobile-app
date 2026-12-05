import type { LucideIcon } from "lucide-react-native";
import { Pressable, View, type PressableProps, type ViewProps } from "react-native";

import { AppIcon } from "./app-icon";
import { AppText } from "./app-text";

const selectedStyles = {
  filter: "border-transparent bg-brand-lavender",
  category: "border-transparent bg-brand-yellow",
};

type ChipProps = Omit<PressableProps, "children"> & {
  label: string;
  kind?: keyof typeof selectedStyles;
  selected?: boolean;
  icon?: LucideIcon;
  filledIcon?: boolean;
};

export function Chip({
  label,
  kind = "filter",
  selected = false,
  icon,
  filledIcon,
  disabled,
  className = "",
  ...props
}: ChipProps) {
  const category = kind === "category";
  const webState = process.env.EXPO_OS === "web" ? { "aria-pressed": selected } : {};

  return (
    <Pressable
      {...props}
      {...webState}
      accessibilityRole="button"
      accessibilityState={{ ...props.accessibilityState, selected }}
      disabled={disabled}
      className={`min-h-12 flex-row items-center justify-center rounded-pill border py-2 press-feedback ${category ? "gap-1.5 px-3" : "gap-2 px-4"} ${selected ? selectedStyles[kind] : "border-divider bg-surface-muted"} ${disabled ? "opacity-50" : ""} ${className}`}
    >
      {icon && <AppIcon icon={icon} size={category ? "sm" : "md"} filled={filledIcon && selected} />}
      <AppText variant={category ? "supporting" : "caption"} className="shrink">{label}</AppText>
    </Pressable>
  );
}

const badgeStyles = {
  favorite: ["bg-favorite-surface", "primary"],
  new: ["bg-new-surface", "success"],
  discount: ["bg-discount-surface", "primary"],
  superhost: ["bg-superhost-surface", "superhost"],
} as const;

type BadgeProps = ViewProps & {
  label: string;
  variant: keyof typeof badgeStyles;
  icon?: LucideIcon;
};

export function Badge({ label, variant, icon, className = "", ...props }: BadgeProps) {
  const [surface, tone] = badgeStyles[variant];
  return (
    <View
      {...props}
      className={`min-h-10 flex-row items-center justify-center gap-2 self-start rounded-pill px-4 py-2 ${surface} ${className}`}
    >
      {icon && <AppIcon icon={icon} size="md" filled className="text-brand-yellow" />}
      <AppText variant="caption" tone={tone} className="shrink">{label}</AppText>
    </View>
  );
}
