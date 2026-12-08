import { useAuth } from "@clerk/expo";
import { Link, Redirect } from "expo-router";
import { ActivityIndicator, View } from "react-native";

import { Button } from "@/components/ui/button";

export default function SsoCallback() {
  const { isSignedIn } = useAuth();

  if (isSignedIn) return <Redirect href="/account" />;

  return (
    <View className="flex-1 items-center justify-center gap-4 bg-auth-surface px-6">
      <ActivityIndicator size="large" accessibilityRole="progressbar" accessibilityLabel="Signing in" />
      <Link href="/sign-in" replace asChild>
        <Button label="Back to sign in" variant="secondary" size="sm" />
      </Link>
    </View>
  );
}
