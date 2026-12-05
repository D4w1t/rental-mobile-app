import { Image } from "expo-image";
import ArrowRight from "lucide-react-native/icons/arrow-right";
import Bookmark from "lucide-react-native/icons/bookmark";
import Building2 from "lucide-react-native/icons/building-2";
import CalendarDays from "lucide-react-native/icons/calendar-days";
import CreditCard from "lucide-react-native/icons/credit-card";
import FileText from "lucide-react-native/icons/file-text";
import Heart from "lucide-react-native/icons/heart";
import House from "lucide-react-native/icons/house";
import List from "lucide-react-native/icons/list";
import LockKeyhole from "lucide-react-native/icons/lock-keyhole";
import Luggage from "lucide-react-native/icons/luggage";
import Map from "lucide-react-native/icons/map";
import MapPin from "lucide-react-native/icons/map-pin";
import MessageSquare from "lucide-react-native/icons/message-square";
import PawPrint from "lucide-react-native/icons/paw-print";
import Search from "lucide-react-native/icons/search";
import Settings from "lucide-react-native/icons/settings";
import Share from "lucide-react-native/icons/share";
import SlidersHorizontal from "lucide-react-native/icons/sliders-horizontal";
import Star from "lucide-react-native/icons/star";
import TreePalm from "lucide-react-native/icons/tree-palm";
import TreePine from "lucide-react-native/icons/tree-pine";
import UserRound from "lucide-react-native/icons/user-round";
import Waves from "lucide-react-native/icons/waves";
import { useEffect, useRef, useState, type ComponentRef, type ReactNode } from "react";
import { ScrollView, StyleSheet, View, type TextInput } from "react-native";

import { AppIcon } from "@/components/ui/app-icon";
import { AppText } from "@/components/ui/app-text";
import { Button, IconButton } from "@/components/ui/button";
import { ListingAmenity, ListingCard, PolicyCard, ProfileRow } from "@/components/ui/cards";
import { Badge, Chip } from "@/components/ui/chip";
import { GlassTabBar } from "@/components/ui/glass-tab-bar";
import { InlineAlert } from "@/components/ui/inline-alert";
import { SegmentedControl, Stepper, Toggle } from "@/components/ui/selection-controls";
import { Surface } from "@/components/ui/surface";
import { TextField } from "@/components/ui/text-field";

const palette = [
  { label: "Primary Yellow", value: "#FFC629", description: "Primary actions, active states", color: "bg-brand-yellow" },
  { label: "Lavender", value: "#C9B4FF", description: "Secondary actions, highlights", color: "bg-brand-lavender" },
  { label: "Text Primary", value: "#0B0B1A", description: "Headings, primary text", color: "bg-ink" },
  { label: "Text Secondary", value: "#6B7280", description: "Body and secondary text", color: "bg-ink-secondary" },
  { label: "Surface White", value: "#FFFFFF", description: "Cards, sheets, modals", color: "bg-surface" },
  { label: "Surface Gray", value: "#F4F5F7", description: "Background and fields", color: "bg-surface-muted" },
  { label: "Border Gray", value: "#E5E7EB", description: "Dividers and borders", color: "bg-divider" },
  { label: "Glass Blur", value: "rgba(255,255,255,0.7)", description: "Tab bar and glass surfaces", color: "bg-glass web:glass-sheen" },
];

const filterLabels = ["Cabins", "Under $300", "Pet Friendly", "Quiet"];
const categories = [
  { label: "All Stays", icon: House },
  { label: "Cabins", icon: TreePine },
  { label: "Beach", icon: Waves },
  { label: "City", icon: Building2 },
  { label: "Villas", icon: TreePalm },
];

const iconSamples = [
  { label: "Home", icon: House },
  { label: "Search", icon: Search },
  { label: "Heart", icon: Heart },
  { label: "Calendar", icon: CalendarDays },
  { label: "Profile", icon: UserRound },
  { label: "Settings", icon: Settings },
  { label: "Location", icon: MapPin },
  { label: "Filters", icon: SlidersHorizontal },
];

const tabs = [
  { value: "home", label: "Home", icon: House, fillWhenSelected: true },
  { value: "search", label: "Search", icon: Search },
  { value: "trips", label: "Trips", icon: CalendarDays },
  { value: "profile", label: "Profile", icon: UserRound },
] as const;

const views = [
  { value: "list", label: "List", icon: List },
  { value: "map", label: "Map", icon: Map },
] as const;

function Panel({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Surface tone="panel" className={`min-w-0 gap-3 p-4 ${className}`}>
      <AppText accessibilityRole="header" variant="cardTitle">{title}</AppText>
      {children}
    </Surface>
  );
}

function LabeledExample({ label, children }: { label: string; children: ReactNode }) {
  return (
    <View className="gap-2 board:flex-row board:items-center">
      <AppText variant="caption" tone="muted" className="board:w-20">{label}</AppText>
      <View className="min-w-0 flex-1">{children}</View>
    </View>
  );
}

function TypeExample({
  label,
  details,
  children,
}: {
  label: string;
  details: string;
  children: ReactNode;
}) {
  return (
    <View className="gap-2 board:flex-row board:items-start">
      <AppText variant="caption" tone="muted" className="board:w-20">{label}</AppText>
      <View className="min-w-0 flex-1">{children}</View>
      <AppText variant="supporting" tone="muted" className="board:w-27">{details}</AppText>
    </View>
  );
}

export function DesignSystemPreview() {
  const [saved, setSaved] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [bookingBusy, setBookingBusy] = useState(false);
  const [filters, setFilters] = useState(["Cabins"]);
  const [category, setCategory] = useState("All Stays");
  const [tab, setTab] = useState<(typeof tabs)[number]["value"]>("home");
  const [view, setView] = useState<(typeof views)[number]["value"]>("list");
  const [enabled, setEnabled] = useState(true);
  const [guests, setGuests] = useState(1);
  const [successVisible, setSuccessVisible] = useState(true);
  const [errorVisible, setErrorVisible] = useState(true);
  const searchField = useRef<ComponentRef<typeof TextInput>>(null);

  useEffect(() => {
    if (!bookingBusy) return;
    const timeout = setTimeout(() => setBookingBusy(false), 1200);
    return () => clearTimeout(timeout);
  }, [bookingBusy]);

  return (
    <ScrollView
      className="bg-board"
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
    >
      <View className="mx-auto w-full max-w-board gap-3 px-3 pt-3 pb-safe-offset-3">
        <View className="gap-3 board:flex-row">
          <Panel title="Brand" className="board:flex-4">
            <View className="aspect-[8/3] w-64 max-w-full">
              <Image
                accessible
                accessibilityLabel="BNB"
                contentFit="contain"
                source={require("@/assets/brand/bnb-wordmark.png")}
                style={StyleSheet.absoluteFill}
              />
            </View>
            <AppText variant="cardTitle" tone="muted">
              Find unforgettable stays for every kind of trip.
            </AppText>
          </Panel>

          <Panel title="Color palette" className="board:flex-11">
            <View className="flex-row flex-wrap gap-3">
              {palette.map(({ label, value, description, color }) => (
                <View key={label} className="min-w-20 flex-1 basis-25 gap-1">
                  <View className={`h-16 rounded-inset border border-divider ios:corner-squircle ${color}`} />
                  <AppText variant="caption">{label}</AppText>
                  <AppText variant="supporting" tone="muted" selectable>{value}</AppText>
                  <AppText variant="supporting" tone="muted">{description}</AppText>
                </View>
              ))}
            </View>
          </Panel>
        </View>

        <View className="gap-3 board:flex-row">
          <Panel title="Typography" className="board:flex-5">
            <TypeExample label="Display" details={"Bold\n56–64 · 1.0 line height"}>
              <AppText variant="display">Find your next stay</AppText>
            </TypeExample>
            <TypeExample label="Heading" details={"Bold\n28–32 · 1.2 line height"}>
              <AppText variant="heading">Modern Cabin with Hot Tub</AppText>
            </TypeExample>
            <TypeExample label="Body" details={"Regular\n16 · 1.5 line height"}>
              <AppText tone="muted">
                From mountain cabins to oceanfront villas, roam helps you find unforgettable stays
                for every kind of trip.
              </AppText>
            </TypeExample>
            <TypeExample label="Caption" details={"Medium\n14"}>
              <AppText variant="caption">Lake Arrowhead, CA</AppText>
            </TypeExample>
            <TypeExample label="Button" details={"Medium\n17–18"}>
              <View className="self-start rounded-pill bg-brand-yellow px-4 py-1">
                <AppText variant="button">Book this stay</AppText>
              </View>
            </TypeExample>
          </Panel>

          <Panel title="Buttons" className="board:flex-4">
            <LabeledExample label="Primary">
              <Button
                label="Book this stay"
                trailing={<AppIcon icon={ArrowRight} />}
                busy={bookingBusy}
                onPress={() => setBookingBusy(true)}
              />
            </LabeledExample>
            <LabeledExample label="Secondary">
              <Button
                label="Continue with Google"
                variant="secondary"
                disabled
                leading={(
                  <View
                    accessibilityLabel="Google logo placeholder"
                    className="size-8 shrink-0 items-center justify-center rounded-inset border border-divider"
                  >
                    <AppText variant="supporting" tone="muted">Logo</AppText>
                  </View>
                )}
              />
            </LabeledExample>
            <LabeledExample label="Icon buttons">
              <View className="flex-row flex-wrap gap-2">
                <IconButton
                  label={saved ? "Remove favorite" : "Favorite"}
                  icon={Heart}
                  size="lg"
                  iconSize="xl"
                  filled={saved}
                  accessibilityState={{ selected: saved }}
                  onPress={() => setSaved(!saved)}
                />
                <IconButton label="Share" icon={Share} size="lg" iconSize="xl" disabled />
                <IconButton
                  label="Focus the search field"
                  icon={Search}
                  size="lg"
                  iconSize="xl"
                  onPress={() => searchField.current?.focus()}
                />
                <IconButton
                  label={bookmarked ? "Remove bookmark" : "Bookmark"}
                  icon={Bookmark}
                  size="lg"
                  iconSize="xl"
                  filled={bookmarked}
                  accessibilityState={{ selected: bookmarked }}
                  onPress={() => setBookmarked(!bookmarked)}
                />
              </View>
            </LabeledExample>
          </Panel>

          <Panel title="Input fields" className="board:flex-5">
            <LabeledExample label="Search field">
              <TextField
                ref={searchField}
                label="Search stays"
                defaultValue="Cabins in California"
                icon={Search}
                trailing={<AppIcon icon={SlidersHorizontal} />}
                returnKeyType="search"
              />
            </LabeledExample>
            <LabeledExample label="Form field (default)">
              <TextField label="Your name" placeholder="Enter your name" icon={UserRound} />
            </LabeledExample>
            <LabeledExample label="Form field (focus)">
              <TextField label="Example name" defaultValue="Joanna Smith" icon={UserRound} />
            </LabeledExample>
            <LabeledExample label="Password field">
              <TextField
                label="Example password"
                defaultValue="example123"
                icon={LockKeyhole}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
              />
            </LabeledExample>
          </Panel>
        </View>

        <View className="gap-3 board:flex-row">
          <Panel title="Filter chips" className="board:flex-5">
            <View className="flex-row flex-wrap gap-2">
              {filterLabels.map((label) => (
                <Chip
                  key={label}
                  label={label}
                  selected={filters.includes(label)}
                  onPress={() => setFilters((current) => current.includes(label)
                    ? current.filter((item) => item !== label)
                    : [...current, label])}
                />
              ))}
            </View>
            <View className="flex-row flex-wrap gap-2">
              {categories.map(({ label, icon }) => (
                <Chip
                  key={label}
                  label={label}
                  icon={icon}
                  kind="category"
                  selected={category === label}
                  filledIcon={label === "All Stays"}
                  onPress={() => setCategory(label)}
                />
              ))}
            </View>
          </Panel>

          <Panel title="Listing card" className="board:flex-4">
            <ListingCard
              title="Modern Cabin with Hot Tub"
              location="Lake Arrowhead, CA"
              rating="4.9"
              reviewCount={342}
              price="$280"
              priceUnit="/ night"
              saved={saved}
              onToggleSave={() => setSaved(!saved)}
            >
              <ListingAmenity label="Hot Tub" icon={CalendarDays} />
              <ListingAmenity label="Pet Friendly" icon={PawPrint} />
            </ListingCard>
          </Panel>

          <Panel title="Policy card" className="board:flex-3">
            <PolicyCard
              title="Ask about policies"
              description="Cancellation, house rules, pets, check-in and more."
              icon={MessageSquare}
            />
            <PolicyCard
              title="Free cancellation"
              description="Full refund up to 7 days before check-in."
              icon={FileText}
            />
          </Panel>

          <Panel title="Profile row" className="board:flex-[2.5]">
            <Surface className="border border-divider">
              <ProfileRow label="Personal info" icon={UserRound} divided />
              <ProfileRow label="Payment methods" icon={CreditCard} divided />
              <ProfileRow label="Trips" icon={Luggage} />
            </Surface>
          </Panel>
        </View>

        <View className="gap-3 board:flex-row">
          <Panel title="Bottom navigation" className="board:flex-[4.5]">
            <GlassTabBar accessibilityLabel="Bottom navigation" items={tabs} value={tab} onValueChange={setTab} />
          </Panel>

          <Panel title="Iconography" className="board:flex-[5.3]">
            <View className="flex-row flex-wrap gap-1.5">
              {iconSamples.map(({ label, icon }) => (
                <View
                  key={label}
                  accessible
                  accessibilityLabel={label}
                  className="size-row items-center justify-center rounded-pill border border-divider bg-surface"
                >
                  <AppIcon icon={icon} />
                </View>
              ))}
            </View>
          </Panel>

          <Panel title="Segmented control" className="board:flex-3">
            <SegmentedControl accessibilityLabel="Results view" items={views} value={view} onValueChange={setView} />
          </Panel>

          <Panel title="Toggles / Steppers" className="board:flex-[2.7]">
            <View className="flex-row flex-wrap items-center gap-3">
              <Toggle label="Example toggle" value={enabled} onValueChange={setEnabled} />
              <Stepper label="guests" value={guests} onValueChange={setGuests} />
            </View>
          </Panel>
        </View>

        <View className="gap-3 board:flex-row">
          <Panel title="Status / Alerts" className="board:flex-8">
            <View className="gap-3 lg:flex-row">
              {successVisible && (
                <InlineAlert
                  tone="success"
                  className="flex-1"
                  message="Account created successfully"
                  onDismiss={() => setSuccessVisible(false)}
                />
              )}
              {errorVisible && (
                <InlineAlert
                  tone="error"
                  className="flex-1"
                  message="Something went wrong. Please try again."
                  onDismiss={() => setErrorVisible(false)}
                />
              )}
              {!successVisible && !errorVisible && (
                <Button
                  size="sm"
                  variant="secondary"
                  label="Restore alerts"
                  onPress={() => {
                    setSuccessVisible(true);
                    setErrorVisible(true);
                  }}
                />
              )}
            </View>
          </Panel>

          <Panel title="Tags / Badges" className="board:flex-5">
            <View className="flex-row flex-wrap gap-2">
              <Badge variant="favorite" icon={Star} label="Guest favorite" />
              <Badge variant="new" label="New" />
              <Badge variant="discount" label="20% off" />
              <Badge variant="superhost" label="Superhost" />
            </View>
          </Panel>
        </View>
      </View>
    </ScrollView>
  );
}
