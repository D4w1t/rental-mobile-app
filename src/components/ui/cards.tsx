import { Image, type ImageProps } from "expo-image";
import type { LucideIcon } from "lucide-react-native";
import ChevronRight from "lucide-react-native/icons/chevron-right";
import Heart from "lucide-react-native/icons/heart";
import ImageIcon from "lucide-react-native/icons/image";
import MapPin from "lucide-react-native/icons/map-pin";
import Star from "lucide-react-native/icons/star";
import { useState, type ReactNode } from "react";
import { Pressable, StyleSheet, View, type ViewProps } from "react-native";

import { AppIcon } from "./app-icon";
import { AppText } from "./app-text";
import { IconButton } from "./button";
import { Surface } from "./surface";

type ListingCardProps = Omit<ViewProps, "children"> & {
  title: string;
  location: string;
  price: string;
  priceUnit?: string;
  rating?: string;
  reviewCount?: number;
  photo?: ImageProps["source"];
  photoLabel?: string;
  saved?: boolean;
  onToggleSave?: () => void;
  children?: ReactNode;
};

export function ListingCard({
  title,
  location,
  price,
  priceUnit,
  rating,
  reviewCount,
  photo,
  photoLabel,
  saved = false,
  onToggleSave,
  children,
  className = "",
  ...props
}: ListingCardProps) {
  const [failedPhoto, setFailedPhoto] = useState<ImageProps["source"]>();
  const showPhoto = photo != null && failedPhoto !== photo;

  return (
    <Surface
      {...props}
      className={`gap-3 p-2 min-[360px]:flex-row ${className}`}
    >
      <View className="aspect-square w-full shrink-0 self-start overflow-hidden rounded-control bg-surface-muted min-[360px]:w-listing-photo ios:corner-squircle">
        {showPhoto ? (
          <Image
            accessible={Boolean(photoLabel)}
            accessibilityLabel={photoLabel}
            source={photo}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            onError={() => setFailedPhoto(photo)}
          />
        ) : (
          <View className="flex-1 items-center justify-center gap-2 p-3">
            <AppIcon icon={ImageIcon} className="text-ink-muted" />
            <AppText variant="supporting" tone="muted" className="text-center">
              Photo unavailable
            </AppText>
          </View>
        )}
        {onToggleSave && (
          <View className="absolute top-2 right-2">
            <IconButton
              label={saved ? "Remove from saved stays" : "Save stay"}
              icon={Heart}
              size="sm"
              variant="surface"
              filled={saved}
              iconClassName={saved ? "text-error-ink" : "text-ink"}
              accessibilityState={{ selected: saved }}
              onPress={onToggleSave}
            />
          </View>
        )}
      </View>
      <View className="min-w-0 flex-1 gap-1.5 py-1">
        <AppText variant="cardTitle">{title}</AppText>
        <View className="flex-row items-center gap-1">
          <AppIcon icon={MapPin} size="sm" className="text-ink-secondary" />
          <AppText variant="caption" tone="secondary" className="shrink">{location}</AppText>
        </View>
        {rating && (
          <View className="flex-row flex-wrap items-center gap-1">
            <AppIcon icon={Star} size="sm" className="text-brand-yellow" filled />
            <AppText variant="caption">{rating}</AppText>
            {reviewCount !== undefined && (
              <AppText variant="caption" tone="secondary">({reviewCount})</AppText>
            )}
          </View>
        )}
        {children && <View className="flex-row flex-wrap gap-1.5 py-1">{children}</View>}
        <View className="flex-row flex-wrap items-baseline gap-1">
          <AppText variant="price" selectable>{price}</AppText>
          {priceUnit && <AppText variant="caption" tone="secondary">{priceUnit}</AppText>}
        </View>
      </View>
    </Surface>
  );
}

export function ListingAmenity({ label, icon }: { label: string; icon: LucideIcon }) {
  return (
    <View className="min-w-0 flex-row items-center gap-1 rounded-pill bg-surface-muted px-1.5 py-1">
      <AppIcon icon={icon} size="sm" />
      <AppText variant="supporting" className="shrink">{label}</AppText>
    </View>
  );
}

type PolicyCardProps = ViewProps & {
  title: string;
  description: string;
  icon: LucideIcon;
  onPress?: () => void;
};

export function PolicyCard({
  title,
  description,
  icon,
  onPress,
  className = "",
  ...props
}: PolicyCardProps) {
  const Container = onPress ? Pressable : View;

  return (
    <Container
      {...props}
      accessibilityRole={onPress ? "button" : undefined}
      onPress={onPress}
      className={`min-h-19 flex-row items-center gap-3 rounded-control border border-transparent bg-policy-surface p-2.5 press-feedback ios:corner-squircle ${className}`}
    >
      <View className="size-12 shrink-0 items-center justify-center rounded-inset bg-policy-icon-surface ios:corner-squircle">
        <AppIcon icon={icon} size="xl" className="text-policy-ink" />
      </View>
      <View className="min-w-0 flex-1 gap-0.5">
        <AppText variant="caption">{title}</AppText>
        <AppText variant="supporting" tone="muted">{description}</AppText>
      </View>
      <AppIcon icon={ChevronRight} size="md" className="text-policy-ink" />
    </Container>
  );
}

type ProfileRowProps = ViewProps & {
  label: string;
  icon: LucideIcon;
  divided?: boolean;
  onPress?: () => void;
};

export function ProfileRow({
  label,
  icon,
  divided = false,
  onPress,
  className = "",
  ...props
}: ProfileRowProps) {
  const Container = onPress ? Pressable : View;

  return (
    <Container
      {...props}
      accessibilityRole={onPress ? "button" : undefined}
      accessibilityLabel={onPress ? label : undefined}
      onPress={onPress}
      className={`min-h-row flex-row items-center gap-3 rounded-inset border border-transparent px-3 py-2 press-feedback ${className}`}
    >
      <View className="size-8 shrink-0 items-center justify-center rounded-inset bg-board-panel">
        <AppIcon icon={icon} />
      </View>
      <AppText variant="caption" className="flex-1">{label}</AppText>
      <AppIcon icon={ChevronRight} size="sm" />
      {divided && <View className="absolute inset-x-3 bottom-0 border-b border-divider" />}
    </Container>
  );
}
