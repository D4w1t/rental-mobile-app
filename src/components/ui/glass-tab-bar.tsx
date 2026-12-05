import {
  GlassView,
  isGlassEffectAPIAvailable,
  isLiquidGlassAvailable,
} from "expo-glass-effect";
import type { LucideIcon } from "lucide-react-native";
import { styled } from "nativewind";
import { useEffect, useState } from "react";
import { AccessibilityInfo, Pressable, View, type ViewProps } from "react-native";

import { AppIcon } from "./app-icon";
import { AppText } from "./app-text";

function GlassBackdrop({ style }: Pick<ViewProps, "style">) {
  return <GlassView pointerEvents="none" style={style} />;
}

const GlassSurface = styled(GlassBackdrop, { className: "style" });
const canUseGlass = process.env.EXPO_OS === "ios" &&
  isLiquidGlassAvailable() && isGlassEffectAPIAvailable();

function useReduceTransparency() {
  const [enabled, setEnabled] = useState(process.env.EXPO_OS === "ios");

  useEffect(() => {
    if (process.env.EXPO_OS !== "ios") return;

    let mounted = true;
    const subscription = AccessibilityInfo.addEventListener("reduceTransparencyChanged", setEnabled);
    void AccessibilityInfo.isReduceTransparencyEnabled().then((value) => {
      if (mounted) setEnabled(value);
    }, () => {});

    return () => {
      mounted = false;
      subscription.remove();
    };
  }, []);

  return enabled;
}

type Tab<T extends string> = {
  value: T;
  label: string;
  icon: LucideIcon;
  fillWhenSelected?: boolean;
};

type GlassTabBarProps<T extends string> = Omit<ViewProps, "children"> & {
  items: readonly Tab<T>[];
  value: T;
  onValueChange: (value: T) => void;
};

export function GlassTabBar<T extends string>({
  items,
  value,
  onValueChange,
  className = "",
  ...props
}: GlassTabBarProps<T>) {
  const reduceTransparency = useReduceTransparency();
  const nativeGlass = canUseGlass && !reduceTransparency;
  const surface = reduceTransparency
    ? "bg-surface"
    : "bg-glass web:glass-sheen web:backdrop-blur-glass";

  return (
    <View
      {...props}
      accessibilityRole="tablist"
      className={`relative min-h-19 flex-row items-stretch gap-1 rounded-pill border border-surface p-1.5 shadow-glass ${nativeGlass ? "" : surface} ${className}`}
    >
      {nativeGlass && <GlassSurface className="absolute inset-0 rounded-pill" />}
      {items.map((item) => {
        const selected = item.value === value;
        return (
          <Pressable
            key={item.value}
            accessibilityRole="tab"
            aria-selected={selected}
            className={`min-h-16 min-w-0 flex-1 items-center justify-center gap-1 rounded-pill border border-transparent px-1 py-2 press-feedback ${selected ? "bg-brand-yellow shadow-glass-active" : ""}`}
            onPress={() => onValueChange(item.value)}
          >
            <AppIcon icon={item.icon} filled={selected && item.fillWhenSelected} />
            <AppText variant="supporting" className="text-center">{item.label}</AppText>
          </Pressable>
        );
      })}
    </View>
  );
}
