import type { LucideIcon } from "lucide-react-native";
import Eye from "lucide-react-native/icons/eye";
import EyeOff from "lucide-react-native/icons/eye-off";
import { use, useState, type ComponentPropsWithRef, type ReactNode } from "react";
import { TextInput, View } from "react-native";

import { AppIcon } from "./app-icon";
import { AppFontsLoaded } from "./app-text";
import { IconButton } from "./button";

type TextFieldProps = ComponentPropsWithRef<typeof TextInput> & {
  label: string;
  icon?: LucideIcon;
  trailing?: ReactNode;
};

export function TextField({
  label,
  icon,
  trailing,
  secureTextEntry = false,
  editable = true,
  onFocus,
  onBlur,
  className = "",
  ...props
}: TextFieldProps) {
  const fontsLoaded = use(AppFontsLoaded);
  const [focused, setFocused] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const surface = focused
    ? "border-focus bg-surface-focused"
    : "border-divider bg-surface-muted";

  return (
    <View className={`min-h-control flex-row items-center gap-3 rounded-control border px-4 py-1 ios:corner-squircle web:focus-within:border-focus web:focus-within:bg-surface-focused ${surface} ${editable ? "" : "opacity-50"} ${className}`}>
      {icon && <AppIcon icon={icon} />}
      <TextInput
        {...props}
        accessibilityLabel={props.accessibilityLabel ?? label}
        className={`min-h-touch min-w-0 flex-1 p-0 text-body text-ink placeholder:text-ink-muted web:outline-none ${fontsLoaded ? "font-jakarta-regular" : "font-sans"}`}
        editable={editable}
        onFocus={(event) => {
          setFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          onBlur?.(event);
        }}
        secureTextEntry={secureTextEntry && !revealed}
      />
      {secureTextEntry ? (
        <IconButton
          label={revealed ? "Hide password" : "Show password"}
          icon={revealed ? Eye : EyeOff}
          variant="plain"
          size="sm"
          disabled={!editable}
          onPress={() => setRevealed(!revealed)}
        />
      ) : trailing}
    </View>
  );
}
