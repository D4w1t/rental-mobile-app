import { ClerkProvider, useAuth } from "@clerk/expo";
import { tokenCache } from "@clerk/expo/token-cache";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";

import { AppFontsLoaded, AppText } from "@/components/ui/app-text";

import "../../global.css";

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY ?? "";

if (!publishableKey) {
  throw new Error("Missing EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY. Add it to .env.local and restart Expo.");
}

if (process.env.EXPO_OS !== "web") {
  void SplashScreen.preventAutoHideAsync();
}

const fonts = {
  "PlusJakartaSans-Regular": require("../../assets/fonts/PlusJakartaSans_400Regular.ttf"),
  "PlusJakartaSans-Medium": require("../../assets/fonts/PlusJakartaSans_500Medium.ttf"),
  "PlusJakartaSans-Bold": require("../../assets/fonts/PlusJakartaSans_700Bold.ttf"),
};

function AppStack() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return (
      <View className="flex-1 items-center justify-center gap-3 bg-auth-surface" accessibilityLiveRegion="polite">
        <ActivityIndicator />
        <AppText variant="caption">Loading BNB…</AppText>
      </View>
    );
  }

  return (
    <Stack>
      <Stack.Protected guard={!isSignedIn}>
        <Stack.Screen name="index" options={{ headerShown: false, title: "BNB" }} />
        <Stack.Screen name="sign-in" options={{ headerShown: false, title: "Sign in" }} />
        <Stack.Screen name="sign-up" options={{ headerShown: false, title: "Create your account" }} />
        <Stack.Screen name="verify-email" options={{ headerShown: false, title: "Verify your email" }} />
      </Stack.Protected>
      <Stack.Protected guard={isSignedIn}>
        <Stack.Screen name="(app)" options={{ headerShown: false }} />
      </Stack.Protected>
      <Stack.Screen name="sso-callback" options={{ headerShown: false, title: "Sign in" }} />
      <Stack.Protected guard={__DEV__}>
        <Stack.Screen name="design-system" options={{ title: "Design system" }} />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  const [loaded, error] = useFonts(fonts);

  useEffect(() => {
    if (process.env.EXPO_OS !== "web" && (loaded || error)) {
      SplashScreen.hide();
    }
  }, [loaded, error]);

  if (process.env.EXPO_OS !== "web" && !loaded && !error) {
    return null;
  }

  return (
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
      <AppFontsLoaded value={loaded}>
        <AppStack />
      </AppFontsLoaded>
    </ClerkProvider>
  );
}
