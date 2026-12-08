import { Stack } from "expo-router";

export default function SignedInLayout() {
  return (
    <Stack>
      <Stack.Screen name="account" options={{ headerShown: false, title: "Your account" }} />
    </Stack>
  );
}
