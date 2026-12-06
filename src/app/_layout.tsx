import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

import { MockAuthFlow } from "@/components/auth/mock-auth-flow";
import { AppFontsLoaded } from "@/components/ui/app-text";

import "../../global.css";

if (process.env.EXPO_OS !== "web") {
  void SplashScreen.preventAutoHideAsync();
}

const fonts = {
  "PlusJakartaSans-Regular": require("../../assets/fonts/PlusJakartaSans_400Regular.ttf"),
  "PlusJakartaSans-Medium": require("../../assets/fonts/PlusJakartaSans_500Medium.ttf"),
  "PlusJakartaSans-Bold": require("../../assets/fonts/PlusJakartaSans_700Bold.ttf"),
};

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
    <AppFontsLoaded value={loaded}>
      <MockAuthFlow>
        <Stack>
          <Stack.Screen name="index" options={{ headerShown: false, title: "BNB" }} />
          <Stack.Screen name="sign-in" options={{ headerShown: false, title: "Sign in" }} />
          <Stack.Screen name="sign-up" options={{ headerShown: false, title: "Create your account" }} />
          <Stack.Screen name="verify-email" options={{ headerShown: false, title: "Verify your email" }} />
          <Stack.Protected guard={__DEV__}>
            <Stack.Screen name="design-system" options={{ title: "Design system" }} />
          </Stack.Protected>
        </Stack>
      </MockAuthFlow>
    </AppFontsLoaded>
  );
}
