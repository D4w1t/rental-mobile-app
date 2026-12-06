import { Redirect } from "expo-router";
import KeyRound from "lucide-react-native/icons/key-round";
import { useRef, useState, type ComponentRef } from "react";
import { Keyboard, Pressable, View } from "react-native";

import { AppText } from "@/components/ui/app-text";
import { TextField } from "@/components/ui/text-field";

import { AuthAction, AuthConfirmation, AuthScreen } from "./auth-screen";
import { useMockAuthFlow } from "./mock-auth-flow";

const demoCode = "123456";

export function EmailVerificationScreen() {
  const { pendingEmail, setPendingEmail } = useMockAuthFlow();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string>();
  const [resent, setResent] = useState(false);
  const [verified, setVerified] = useState(false);
  const codeField = useRef<ComponentRef<typeof TextField>>(null);

  function verifyEmail() {
    if (code !== demoCode) {
      setError(code.length === demoCode.length ? "That code didn’t match. Try again." : "Enter all 6 digits.");
      codeField.current?.focus();
      return;
    }

    Keyboard.dismiss();
    setCode("");
    setVerified(true);
    setPendingEmail(null);
  }

  function resendCode() {
    setCode("");
    setError(undefined);
    setResent(true);
  }

  if (verified) {
    return <AuthConfirmation title="Email verified" description="You verified your email in this demo." />;
  }

  if (!pendingEmail) {
    return <Redirect href="/sign-up" />;
  }

  return (
    <AuthScreen
      title="Verify your email"
      description={`Enter the six-digit code to verify ${pendingEmail}.`}
      backFallback="/sign-up"
    >
      <View className="gap-5">
        <View className="gap-2">
          <TextField
            ref={codeField}
            layout="stacked"
            label="Verification code"
            icon={KeyRound}
            placeholder="6-digit code"
            value={code}
            onChangeText={(text) => {
              setCode(text.replace(/\D/g, "").slice(0, demoCode.length));
              setError(undefined);
            }}
            error={error}
            inputMode="numeric"
            autoComplete="one-time-code"
            returnKeyType="done"
            submitBehavior="submit"
            onSubmitEditing={verifyEmail}
          />
          <AppText variant="caption" tone="secondary" accessibilityLiveRegion="polite" className="px-2">
            {resent ? `Demo code is ready. Enter ${demoCode}.` : `Use demo code ${demoCode}.`}
          </AppText>
        </View>
        <AuthAction label="Verify email" onPress={verifyEmail} />
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={resendCode}
        className="mt-3 min-h-touch justify-center self-center rounded-inset border border-transparent px-2 press-feedback"
      >
        <AppText variant="caption" className="underline">Resend code</AppText>
      </Pressable>
    </AuthScreen>
  );
}
