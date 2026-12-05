import type { LucideIcon } from "lucide-react-native";
import { styled } from "nativewind";
import { View, type ViewProps } from "react-native";

type IconViewProps = Pick<ViewProps, "style"> & {
  icon: LucideIcon;
  color?: string;
  filled?: boolean;
};

function IconView({ icon: Glyph, color = "currentColor", filled, style }: IconViewProps) {
  return (
    <View accessible={false} aria-hidden pointerEvents="none" style={style}>
      <Glyph
        color={color}
        fill={filled ? color : "none"}
        width="100%"
        height="100%"
      />
    </View>
  );
}

const StyledIcon = styled(IconView, {
  className: { target: "style", nativeStyleMapping: { color: true } },
});

const sizes = {
  sm: "size-4",
  md: "size-5",
  lg: "size-6",
  xl: "size-7",
};

export function AppIcon({
  icon,
  size = "lg",
  filled,
  className = "text-ink",
}: {
  icon: LucideIcon;
  size?: keyof typeof sizes;
  filled?: boolean;
  className?: string;
}) {
  return (
    <StyledIcon
      icon={icon}
      filled={filled}
      className={`${sizes[size]} shrink-0 ${className}`}
    />
  );
}
