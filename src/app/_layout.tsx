import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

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
      <Stack>
        <Stack.Protected guard={__DEV__}>
          <Stack.Screen name="design-system" options={{ title: "Design system" }} />
        </Stack.Protected>
      </Stack>
    </AppFontsLoaded>
  );
}
