import type { LucideIcon } from "lucide-react-native";
import Eye from "lucide-react-native/icons/eye";
import EyeOff from "lucide-react-native/icons/eye-off";
import {
  use,
  useImperativeHandle,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type ComponentRef,
  type ReactNode,
} from "react";
import { TextInput, View } from "react-native";

import { AppIcon } from "./app-icon";
import { AppFontsLoaded, AppText } from "./app-text";
import { IconButton } from "./button";

type TextFieldProps = ComponentPropsWithRef<typeof TextInput> & {
  label: string;
  icon?: LucideIcon;
  trailing?: ReactNode;
  layout?: "inline" | "stacked";
  error?: string;
};

export function TextField({
  label,
  icon,
  trailing,
  layout = "inline",
  error,
  ref,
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
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  useImperativeHandle(ref, () => inputRef.current!);

  const stacked = layout === "stacked";
  const border = error ? "border-error-icon" : focused ? "border-focus" : stacked ? "border-transparent" : "border-divider";
  const surface = focused ? "bg-surface-focused" : stacked ? "bg-auth-field" : "bg-surface-muted";
  const webFocus = error ? "web:focus-within:bg-surface-focused" : "web:focus-within:border-focus web:focus-within:bg-surface-focused";
  const row = stacked ? "min-h-15 gap-5 py-1.5 pl-5 pr-2" : "min-h-control gap-3 px-4 py-1";
  const inputSize = stacked ? "min-h-6 text-auth-input" : "min-h-touch flex-1 text-body";
  const input = (
    <TextInput
      {...props}
      ref={inputRef}
      accessibilityLabel={props.accessibilityLabel ?? label}
      accessibilityHint={error ?? props.accessibilityHint}
      className={`min-w-0 p-0 text-ink placeholder:text-ink-muted web:outline-none ${inputSize} ${fontsLoaded ? "font-jakarta-regular" : "font-sans"}`}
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
  );

  const field = (
    <View className={`flex-row items-center rounded-control border ios:corner-squircle ${row} ${border} ${surface} ${webFocus} ${editable ? "" : "opacity-50"} ${className}`}>
      {icon && <AppIcon icon={icon} />}
      {stacked ? (
        <View className="min-w-0 flex-1">
          <AppText
            variant="caption"
            accessible={false}
            aria-hidden
            onPress={editable ? () => inputRef.current?.focus() : undefined}
          >
            {label}
          </AppText>
          {input}
        </View>
      ) : input}
      {secureTextEntry ? (
        <IconButton
          label={revealed ? "Hide password" : "Show password"}
          icon={revealed ? Eye : EyeOff}
          variant="plain"
          size="sm"
          disabled={!editable}
          onPress={() => setRevealed((current) => !current)}
        />
      ) : trailing}
    </View>
  );

  if (!stacked) {
    return field;
  }

  return (
    <View className="gap-1">
      {field}
      {error && (
        <AppText variant="supporting" tone="error" accessibilityRole="alert" accessibilityLiveRegion="polite" className="px-2">
          {error}
        </AppText>
      )}
    </View>
  );
}
