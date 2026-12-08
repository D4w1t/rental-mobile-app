import { useClerk, useUser } from "@clerk/expo";
import { StatusBar } from "expo-status-bar";
import { styled } from "nativewind";
import { useRef, useState } from "react";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AppText } from "@/components/ui/app-text";
import { Button } from "@/components/ui/button";
import { InlineAlert } from "@/components/ui/inline-alert";

import { getAuthError } from "./auth-flow";

const AccountSafeArea = styled(SafeAreaView);

export function AccountScreen() {
  const { signOut } = useClerk();
  const { user } = useUser();
  const signOutInProgress = useRef(false);
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState<string>();
  const email = user?.primaryEmailAddress?.emailAddress;

  async function endSession() {
    if (signOutInProgress.current) return;

    signOutInProgress.current = true;
    setSigningOut(true);
    setError(undefined);
    try {
      await signOut();
    } catch (error) {
      setError(getAuthError(error, "Couldn’t sign out. Try again."));
    } finally {
      signOutInProgress.current = false;
      setSigningOut(false);
    }
  }

  return (
    <AccountSafeArea className="flex-1 bg-auth-surface">
      <StatusBar style="dark" />
      <ScrollView className="flex-1" contentInsetAdjustmentBehavior="never">
        <View className="w-full max-w-onboarding-width gap-6 self-center px-6 py-7">
          <AppText variant="authTitle" accessibilityRole="header">Your account</AppText>
          {(user?.fullName || email) && (
            <View className="gap-2">
              {user?.fullName && <AppText variant="heading">{user.fullName}</AppText>}
              {email && <AppText tone="secondary">{email}</AppText>}
            </View>
          )}
          {error && <InlineAlert tone="error" message={error} />}
          <Button label="Sign out" variant="auth" busy={signingOut} onPress={endSession} />
        </View>
      </ScrollView>
    </AccountSafeArea>
  );
}
