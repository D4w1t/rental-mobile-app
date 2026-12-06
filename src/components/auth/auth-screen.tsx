import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import ArrowRight from "lucide-react-native/icons/arrow-right";
import ChevronLeft from "lucide-react-native/icons/chevron-left";
import { styled } from "nativewind";
import type { ReactNode } from "react";
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AppIcon } from "@/components/ui/app-icon";
import { AppText } from "@/components/ui/app-text";
import { Button, IconButton } from "@/components/ui/button";

const AuthSafeArea = styled(SafeAreaView);

type AuthScreenProps = {
  title: string;
  description: string;
  children: ReactNode;
  backFallback?: "/" | "/sign-up";
  onBack?: () => void;
};

export function AuthScreen({
  title,
  description,
  children,
  backFallback = "/",
  onBack,
}: AuthScreenProps) {
  const router = useRouter();

  function goBack() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace(backFallback);
    }
  }

  return (
    <View className="flex-1 bg-auth-surface">
      <StatusBar style="dark" />
      <AuthSafeArea
        className="flex-1 android:pb-6"
        edges={{ top: "additive", right: "additive", bottom: "maximum", left: "additive" }}
      >
        <KeyboardAvoidingView
          style={styles.fill}
          behavior={process.env.EXPO_OS === "ios" ? "padding" : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            contentInsetAdjustmentBehavior="never"
            keyboardShouldPersistTaps="handled"
          >
            <View className="w-full max-w-onboarding-width self-center px-6 pb-6 pt-2">
              <View className="-ml-1 flex-row items-center justify-between">
                <IconButton
                  label="Back"
                  icon={ChevronLeft}
                  size="sm"
                  variant="auth"
                  onPress={onBack ?? goBack}
                />
                <View className="h-8 w-19 shrink-0">
                  <Image
                    source={require("@/assets/brand/bnb-wordmark.png")}
                    style={StyleSheet.absoluteFill}
                    contentFit="contain"
                    accessible={false}
                  />
                </View>
              </View>
              <View className="mt-7 gap-2.5">
                <AppText variant="authTitle" accessibilityRole="header">
                  {title}
                </AppText>
                <AppText variant="authIntro" tone="secondary" className="max-w-auth-intro">
                  {description}
                </AppText>
              </View>
              <View className="mt-6">{children}</View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </AuthSafeArea>
    </View>
  );
}

export function AuthAction({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Button
      label={label}
      variant="auth"
      size="auth"
      className="-mx-0.5"
      trailing={<AppIcon icon={ArrowRight} />}
      onPress={onPress}
    />
  );
}

export function AuthConfirmation({ title, description }: { title: string; description: string }) {
  const router = useRouter();

  function returnToOnboarding() {
    router.dismissTo("/");
  }

  return (
    <AuthScreen title={title} description={description} onBack={returnToOnboarding}>
      <AuthAction label="Back to onboarding" onPress={returnToOnboarding} />
    </AuthScreen>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  scrollContent: { flexGrow: 1 },
});
