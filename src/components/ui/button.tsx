import type { LucideIcon } from "lucide-react-native";
import type { ReactNode } from "react";
import { ActivityIndicator, Pressable, View, type PressableProps } from "react-native";

import { AppIcon } from "./app-icon";
import { AppText } from "./app-text";

const buttonVariants = {
  primary: "border-transparent bg-brand-yellow",
  secondary: "border-divider bg-surface",
  onboarding: "border-transparent bg-onboarding-action",
  auth: "border-transparent bg-auth-action",
  authProvider: "border-auth-divider bg-surface",
};

const buttonSizes = {
  sm: "min-h-12 px-4",
  md: "min-h-control px-5",
  lg: "min-h-16 px-6",
  auth: "min-h-row px-5",
};

type ButtonProps = Omit<PressableProps, "children"> & {
  label: string;
  variant?: keyof typeof buttonVariants;
  size?: keyof typeof buttonSizes;
  busy?: boolean;
  leading?: ReactNode;
  trailing?: ReactNode;
};

export function Button({
  label,
  variant = "primary",
  size = "md",
  busy = false,
  disabled = false,
  leading,
  trailing,
  className = "",
  ...props
}: ButtonProps) {
  const isAuthProvider = variant === "authProvider";
  const labelVariant = isAuthProvider ? "caption" : variant === "auth" ? "authAction" : "button";

  return (
    <Pressable
      {...props}
      accessibilityRole="button"
      accessibilityLabel={props.accessibilityLabel ?? label}
      aria-busy={busy}
      disabled={disabled || busy}
      className={`flex-row items-center gap-3 rounded-pill border py-2 press-feedback ${buttonVariants[variant]} ${buttonSizes[size]} ${disabled ? "opacity-50" : ""} ${className}`}
    >
      {trailing && <View className="size-6 shrink-0" />}
      <View className={`flex-1 flex-row items-center justify-center ${isAuthProvider ? "gap-7" : "gap-3"}`}>
        {busy ? <ActivityIndicator size="small" /> : leading}
        <AppText
          variant={labelVariant}
          className={isAuthProvider ? "min-w-36 shrink text-left" : "shrink text-center"}
        >
          {label}
        </AppText>
      </View>
      {trailing && <View className="size-6 shrink-0">{busy ? null : trailing}</View>}
    </Pressable>
  );
}

const iconButtonVariants = {
  muted: "border-divider bg-surface-muted",
  surface: "border-divider bg-surface",
  plain: "border-transparent",
  auth: "border-divider bg-auth-surface",
};

const iconButtonSizes = {
  sm: "size-touch",
  md: "size-12",
  lg: "size-17",
};

type IconButtonProps = Omit<PressableProps, "children" | "accessibilityLabel"> & {
  label: string;
  icon: LucideIcon;
  variant?: keyof typeof iconButtonVariants;
  size?: keyof typeof iconButtonSizes;
  iconSize?: "sm" | "md" | "lg" | "xl";
  filled?: boolean;
  iconClassName?: string;
};

export function IconButton({
  label,
  icon,
  variant = "muted",
  size = "md",
  iconSize = "lg",
  filled,
  iconClassName,
  disabled,
  className = "",
  ...props
}: IconButtonProps) {
  return (
    <Pressable
      {...props}
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      className={`shrink-0 items-center justify-center rounded-pill border press-feedback ${iconButtonVariants[variant]} ${iconButtonSizes[size]} ${disabled ? "opacity-50" : ""} ${className}`}
    >
      <AppIcon icon={icon} size={iconSize} filled={filled} className={iconClassName} />
    </Pressable>
  );
}
