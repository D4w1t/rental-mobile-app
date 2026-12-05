import Check from "lucide-react-native/icons/check";
import CircleAlert from "lucide-react-native/icons/circle-alert";
import X from "lucide-react-native/icons/x";
import { View, type ViewProps } from "react-native";

import { AppIcon } from "./app-icon";
import { AppText } from "./app-text";
import { IconButton } from "./button";

const alertStyles = {
  success: {
    icon: Check,
    surface: "bg-success-surface",
    iconSurface: "bg-success-icon",
    close: "text-success-ink",
  },
  error: {
    icon: CircleAlert,
    surface: "bg-error-surface",
    iconSurface: "bg-error-icon",
    close: "text-error-ink",
  },
};

type InlineAlertProps = ViewProps & {
  tone: keyof typeof alertStyles;
  message: string;
  onDismiss?: () => void;
};

export function InlineAlert({
  tone,
  message,
  onDismiss,
  className = "",
  ...props
}: InlineAlertProps) {
  const { icon, surface, iconSurface, close } = alertStyles[tone];
  return (
    <View
      {...props}
      className={`min-h-12 flex-row items-center gap-3 rounded-inset px-4 py-0.5 ios:corner-squircle ${surface} ${className}`}
    >
      <View className={`size-7 shrink-0 items-center justify-center rounded-pill ${iconSurface}`}>
        <AppIcon icon={icon} size="sm" className="text-surface" />
      </View>
      <AppText
        accessibilityRole="alert"
        variant="caption"
        tone={tone}
        selectable
        className="flex-1 py-2"
      >
        {message}
      </AppText>
      {onDismiss && (
        <IconButton
          size="sm"
          variant="plain"
          icon={X}
          iconSize="sm"
          iconClassName={close}
          label={`Dismiss ${tone} alert`}
          onPress={onDismiss}
        />
      )}
    </View>
  );
}
