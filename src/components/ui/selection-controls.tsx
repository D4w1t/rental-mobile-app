import type { LucideIcon } from "lucide-react-native";
import Minus from "lucide-react-native/icons/minus";
import Plus from "lucide-react-native/icons/plus";
import { Pressable, View, type PressableProps, type ViewProps } from "react-native";

import { AppIcon } from "./app-icon";
import { AppText } from "./app-text";
import { IconButton } from "./button";

type Segment<T extends string> = {
  label: string;
  value: T;
  icon?: LucideIcon;
};

type SegmentedControlProps<T extends string> = Omit<ViewProps, "children"> & {
  items: readonly Segment<T>[];
  value: T;
  onValueChange: (value: T) => void;
};

export function SegmentedControl<T extends string>({
  items,
  value,
  onValueChange,
  className = "",
  ...props
}: SegmentedControlProps<T>) {
  return (
    <View
      {...props}
      accessibilityRole="tablist"
      className={`min-h-row flex-row items-stretch gap-1 rounded-pill border border-divider bg-surface-muted p-1 ${className}`}
    >
      {items.map((item) => {
        const selected = value === item.value;
        return (
          <Pressable
            key={item.value}
            accessibilityRole="tab"
            aria-selected={selected}
            className={`min-h-touch min-w-0 flex-1 flex-row items-center justify-center gap-2 rounded-pill border border-transparent px-2 py-1.5 press-feedback ${selected ? "bg-segment-active" : ""}`}
            onPress={() => onValueChange(item.value)}
          >
            {item.icon && <AppIcon icon={item.icon} size="md" className={selected ? "text-surface" : "text-ink"} />}
            <AppText variant="caption" tone={selected ? "inverse" : "primary"} className="shrink">
              {item.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

type ToggleProps = Omit<PressableProps, "children" | "onPress"> & {
  label: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
};

export function Toggle({
  label,
  value,
  onValueChange,
  disabled,
  className = "",
  ...props
}: ToggleProps) {
  return (
    <Pressable
      {...props}
      accessibilityRole="switch"
      accessibilityLabel={label}
      aria-checked={value}
      disabled={disabled}
      className={`min-h-touch self-start justify-center rounded-pill border border-transparent press-feedback ${disabled ? "opacity-50" : ""} ${className}`}
      onPress={() => onValueChange(!value)}
    >
      <View className={`h-9 w-16 flex-row items-center rounded-pill p-1 ${value ? "justify-end bg-brand-yellow" : "bg-divider"}`}>
        <View className="size-7 rounded-pill bg-surface" />
      </View>
    </Pressable>
  );
}

type StepperProps = Omit<ViewProps, "children"> & {
  label: string;
  value: number;
  min?: number;
  max?: number;
  onValueChange: (value: number) => void;
};

export function Stepper({
  label,
  value,
  min = 1,
  max = Number.MAX_SAFE_INTEGER,
  onValueChange,
  className = "",
  ...props
}: StepperProps) {
  return (
    <View
      {...props}
      className={`flex-row items-center self-start rounded-pill border border-divider bg-surface ${className}`}
    >
      <IconButton
        icon={Minus}
        label={`Decrease ${label}`}
        size="sm"
        variant="plain"
        disabled={value <= min}
        onPress={() => onValueChange(Math.max(value - 1, min))}
      />
      <AppText
        accessibilityLabel={`${label}, ${value}`}
        accessibilityLiveRegion="polite"
        variant="button"
        className="min-w-9 text-center tabular-nums"
      >
        {value}
      </AppText>
      <IconButton
        icon={Plus}
        label={`Increase ${label}`}
        size="sm"
        variant="plain"
        disabled={value >= max}
        onPress={() => onValueChange(Math.min(value + 1, max))}
      />
    </View>
  );
}
