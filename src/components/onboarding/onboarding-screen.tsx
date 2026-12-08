import { Image } from "expo-image";
import { Link } from "expo-router";
import { StatusBar } from "expo-status-bar";
import ArrowRight from "lucide-react-native/icons/arrow-right";
import MapPin from "lucide-react-native/icons/map-pin";
import { styled } from "nativewind";
import { useEffect, useRef, useState, type ComponentRef } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  type LayoutChangeEvent,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";

import { getAuthError } from "@/components/auth/auth-flow";
import { useSocialSignIn } from "@/components/auth/use-social-sign-in";
import { AppIcon } from "@/components/ui/app-icon";
import { AppText } from "@/components/ui/app-text";
import { Button } from "@/components/ui/button";
import { InlineAlert } from "@/components/ui/inline-alert";

const slides = [
  {
    image: require("@/assets/onboarding/mountain-lodge.jpg"),
    imagePosition: "center",
    location: "Paradise Park, WA",
    title: "Find a stay that fits your story",
    description:
      "From mountain cabins to oceanfront villas, BNB helps you find unforgettable stays for every kind of trip.",
  },
  {
    image: require("@/assets/onboarding/positano.jpg"),
    imagePosition: "center",
    location: "Positano, Italy",
    title: "Describe your perfect stay",
    description:
      "Tell BNB what matters, from a quiet getaway to somewhere the whole family can stay.",
  },
  {
    image: require("@/assets/onboarding/cabin-interior.jpg"),
    imagePosition: "center",
    location: "Maine, USA",
    title: "Know before you book",
    description:
      "Get answers about a stay’s house rules and amenities, and read BNB’s booking policies.",
  },
] as const;

const PanelCurve = styled(Svg, {
  className: { target: "style", nativeStyleMapping: { color: true } },
});
const isWeb = process.env.EXPO_OS === "web";

function SlidePhoto({ slide }: { slide: (typeof slides)[number] }) {
  return (
    <>
      <Image
        source={slide.image}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        contentPosition={slide.imagePosition}
        accessible={false}
      />
      <View className="pointer-events-none absolute inset-x-0 bottom-0 px-6 pb-onboarding-curve">
        <View className="mb-3 min-h-10 flex-row items-center gap-2 self-start rounded-pill border border-onboarding-location-ring bg-onboarding-location px-3.5 py-2">
          <AppIcon icon={MapPin} size="md" className="text-surface" />
          <AppText variant="caption" tone="inverse">
            {slide.location}
          </AppText>
        </View>
      </View>
    </>
  );
}

export function OnboardingScreen() {
  const { top, right, bottom, left } = useSafeAreaInsets();
  const signInWith = useSocialSignIn();
  const signInInProgress = useRef(false);
  const pager = useRef<ComponentRef<typeof ScrollView>>(null);
  const currentIndex = useRef(0);
  const [viewportHeight, setViewportHeight] = useState(0);
  const [pageWidth, setPageWidth] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [signingIn, setSigningIn] = useState(false);
  const [signInError, setSignInError] = useState<string>();
  const activeSlide = slides[activeIndex];

  useEffect(() => {
    pager.current?.scrollTo({ x: pageWidth * currentIndex.current, animated: false });
  }, [pageWidth]);

  function setCurrentSlide(index: number) {
    if (index !== currentIndex.current) {
      currentIndex.current = index;
      setActiveIndex(index);
    }
  }

  function measureHero(event: LayoutChangeEvent) {
    setPageWidth(event.nativeEvent.layout.width);
  }

  function updateFromScroll(event: NativeSyntheticEvent<NativeScrollEvent>) {
    const { contentOffset, layoutMeasurement } = event.nativeEvent;
    if (layoutMeasurement.width > 0) {
      const index = Math.round(contentOffset.x / layoutMeasurement.width);
      setCurrentSlide(Math.min(Math.max(index, 0), slides.length - 1));
    }
  }

  function selectSlide(index: number) {
    setCurrentSlide(index);
    pager.current?.scrollTo({ x: pageWidth * index, animated: false });
  }

  async function continueWithGoogle() {
    if (signInInProgress.current) return;

    signInInProgress.current = true;
    setSigningIn(true);
    setSignInError(undefined);
    try {
      setSignInError(await signInWith("oauth_google"));
    } catch (error) {
      setSignInError(getAuthError(error, "Couldn’t sign in with Google. Try again."));
    } finally {
      signInInProgress.current = false;
      setSigningIn(false);
    }
  }

  return (
    <ScrollView
      className="flex-1 bg-surface-muted"
      contentInsetAdjustmentBehavior="never"
      showsVerticalScrollIndicator={false}
      onLayout={isWeb ? undefined : (event) => setViewportHeight(event.nativeEvent.layout.height)}
    >
      <StatusBar style="dark" />
      <View
        className="w-full max-w-onboarding-width self-center bg-onboarding-sky web:min-h-dvh"
        style={isWeb ? undefined : { minHeight: viewportHeight }}
      >
        <View className="relative min-h-onboarding-hero flex-1" onLayout={measureHero}>
          {pageWidth > 0 ? (
            <ScrollView
              ref={pager}
              style={StyleSheet.absoluteFill}
              contentContainerStyle={styles.photoRow}
              contentInsetAdjustmentBehavior="never"
              horizontal
              pagingEnabled
              directionalLockEnabled
              bounces={false}
              showsHorizontalScrollIndicator={false}
              onMomentumScrollEnd={updateFromScroll}
              onScroll={isWeb ? updateFromScroll : undefined}
              scrollEventThrottle={32}
            >
              {slides.map((slide, index) => (
                <View
                  key={slide.title}
                  className="relative h-full overflow-hidden"
                  style={{ width: pageWidth }}
                  aria-hidden={index !== activeIndex}
                  importantForAccessibility={
                    index === activeIndex ? "auto" : "no-hide-descendants"
                  }
                >
                  <SlidePhoto slide={slide} />
                </View>
              ))}
            </ScrollView>
          ) : (
            <SlidePhoto slide={slides[0]} />
          )}
          <View className="pointer-events-none absolute inset-x-0 top-0 h-onboarding-scrim onboarding-header-scrim" />
          <View
            className={`absolute inset-x-0 top-0 flex-row items-center justify-between px-6 ${top === 0 ? "pt-6" : ""}`}
            style={{ marginTop: top, marginLeft: left, marginRight: right, pointerEvents: "box-none" }}
          >
            <View className="aspect-[8/3] w-34">
              <Image
                source={require("@/assets/brand/bnb-wordmark.png")}
                style={StyleSheet.absoluteFill}
                contentFit="contain"
                accessible
                accessibilityLabel="BNB"
              />
            </View>
            <Link href="/sign-in" asChild>
              <Pressable className="min-h-touch justify-center rounded-pill border border-transparent bg-glass px-4 press-feedback">
                <AppText variant="caption">Skip</AppText>
              </Pressable>
            </Link>
          </View>
        </View>

        <View className="-mt-onboarding-curve relative">
          <View className="pointer-events-none absolute inset-x-0 bottom-0 top-onboarding-curve bg-surface" />
          <View className="pointer-events-none absolute inset-x-0 top-0 h-onboarding-curve">
            <PanelCurve
              className="text-surface"
              width="100%"
              height="100%"
              viewBox="0 0 390 64"
              preserveAspectRatio="none"
            >
              <Path
                fill="currentColor"
                d="M0 46C0 20 19 2 47 1C130-3 239 4 348 31C373 37 390 46 390 64H0Z"
              />
            </PanelCurve>
          </View>
          <View
            className={`gap-3 px-6 pt-2.5 ${bottom === 0 ? "pb-5" : ""}`}
            style={{ marginBottom: bottom, marginLeft: left, marginRight: right }}
          >
            <View className="px-1.5">
              <View className="flex-row self-start">
                {slides.map((slide, index) => {
                  const selected = index === activeIndex;
                  return (
                    <Pressable
                      key={slide.title}
                      accessibilityRole="button"
                      accessibilityLabel={`Slide ${index + 1} of ${slides.length}: ${slide.title}`}
                      accessibilityState={{ selected }}
                      onPress={() => selectSlide(index)}
                      className="min-h-touch justify-center rounded-pill border border-transparent pr-2 press-feedback"
                    >
                      <View
                        className={`h-1.5 w-8 rounded-pill ${selected ? "bg-onboarding-progress" : "bg-onboarding-track"}`}
                      />
                    </Pressable>
                  );
                })}
              </View>
              <View className="min-h-onboarding-copy gap-2.5" accessibilityLiveRegion="polite">
                <AppText variant="onboardingTitle" accessibilityRole="header">
                  {activeSlide.title}
                </AppText>
                <AppText variant="onboardingBody" tone="secondary">
                  {activeSlide.description}
                </AppText>
              </View>
            </View>
            <View className="gap-2">
              <Link href="/sign-up" asChild>
                <Button
                  label="Get started"
                  size="sm"
                  variant="onboarding"
                  trailing={<AppIcon icon={ArrowRight} />}
                />
              </Link>
              <Button
                label="Continue with Google"
                variant="secondary"
                size="sm"
                busy={signingIn}
                onPress={continueWithGoogle}
                leading={
                  <View className="size-6 shrink-0">
                    <Image
                      source={require("@/assets/brand/google-g.svg")}
                      style={StyleSheet.absoluteFill}
                      contentFit="contain"
                      accessible={false}
                    />
                  </View>
                }
              />
              {signInError && <InlineAlert tone="error" message={signInError} />}
            </View>
          </View>
        </View>
      </View>
      {__DEV__ && (
        <View className="w-full max-w-onboarding-width self-center bg-surface px-6 pb-6">
          <Link href="/design-system" asChild>
            <Button label="Design system" variant="secondary" size="sm" />
          </Link>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  photoRow: {
    height: "100%",
  },
});
