import { useSignIn, useSignUp } from "@clerk/expo";
import { Redirect } from "expo-router";
import KeyRound from "lucide-react-native/icons/key-round";
import { useRef, useState, type ComponentRef } from "react";
import { Keyboard, Pressable, View } from "react-native";

import { AppText } from "@/components/ui/app-text";
import { TextField } from "@/components/ui/text-field";

import { getAuthError } from "./auth-flow";
import { AuthAction, AuthScreen } from "./auth-screen";

const codeLength = 6;

export function EmailVerificationScreen({ flow }: { flow?: string | string[] }) {
  const { signIn } = useSignIn();
  const { signUp } = useSignUp();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string>();
  const [resent, setResent] = useState(false);
  const [request, setRequest] = useState<"verify" | "resend" | null>(null);
  const requestInProgress = useRef(false);
  const codeField = useRef<ComponentRef<typeof TextField>>(null);
  const isSignUp = flow === "sign-up";
  const isEmailCode = flow === "email-code";
  const isEmailChallenge = flow === "email-challenge";
  const backFallback = isEmailCode || isEmailChallenge ? "/sign-in" : "/sign-up";
  const attempt = isSignUp ? signUp : signIn;
  const completed = attempt.status === "complete";
  const busy = request !== null;

  const awaitingSignUpCode = isSignUp && signUp.status === "missing_requirements" &&
    signUp.unverifiedFields.includes("email_address") && signUp.verifications.emailAddress.strategy === "email_code";
  const awaitingSignInCode = isEmailCode && signIn.status === "needs_first_factor" &&
    signIn.firstFactorVerification.strategy === "email_code";
  const awaitingChallenge = isEmailChallenge &&
    (signIn.status === "needs_client_trust" || signIn.status === "needs_second_factor") &&
    signIn.secondFactorVerification.strategy === "email_code";

  async function runRequest(action: "verify" | "resend", run: () => Promise<void>, fallback: string) {
    if (requestInProgress.current) return;

    requestInProgress.current = true;
    setRequest(action);
    setError(undefined);
    try {
      await run();
    } catch (error) {
      setError(getAuthError(error, fallback));
    } finally {
      requestInProgress.current = false;
      setRequest(null);
    }
  }

  function verifyEmail() {
    if (requestInProgress.current) return;
    if (!completed && code.length !== codeLength) {
      setError("Enter all 6 digits.");
      codeField.current?.focus();
      return;
    }
    Keyboard.dismiss();

    void runRequest("verify", async () => {
      if (!completed) {
        const { error } = isSignUp
          ? await signUp.verifications.verifyEmailCode({ code })
          : isEmailCode
            ? await signIn.emailCode.verifyCode({ code })
            : await signIn.mfa.verifyEmailCode({ code });
        if (error) throw error;
      }

      if (attempt.status !== "complete") {
        setError("Another step is required. Go back and try a different sign-in method.");
        return;
      }

      const { error } = await attempt.finalize();
      if (error) throw error;
    }, "Couldn’t verify the code. Try again.");
  }

  function resendCode() {
    void runRequest("resend", async () => {
      const { error } = isSignUp
        ? await signUp.verifications.sendEmailCode()
        : isEmailCode
          ? await signIn.emailCode.sendCode()
          : await signIn.mfa.sendEmailCode();
      if (error) throw error;

      setCode("");
      setResent(true);
    }, "Couldn’t send a new code. Try again.");
  }

  if (!(isSignUp || isEmailCode || isEmailChallenge) || !attempt.id ||
    !(completed || awaitingSignUpCode || awaitingSignInCode || awaitingChallenge)) {
    return <Redirect href={backFallback} />;
  }

  const email = isSignUp ? signUp.emailAddress : signIn.identifier;
  const description = completed
    ? "Your code was verified. Continue to your account."
    : `Enter the six-digit code sent to ${email ?? "your email address"}.`;

  return (
    <AuthScreen
      title="Verify your email"
      description={description}
      backFallback={backFallback}
      backDisabled={busy}
    >
      <View className="gap-5">
        {!completed && (
          <View className="gap-2">
            <TextField
              ref={codeField}
              layout="stacked"
              label="Verification code"
              icon={KeyRound}
              placeholder="6-digit code"
              value={code}
              onChangeText={(text) => {
                setCode(text.replace(/\D/g, "").slice(0, codeLength));
                setError(undefined);
              }}
              editable={!busy}
              error={error}
              inputMode="numeric"
              autoComplete="one-time-code"
              returnKeyType="done"
              submitBehavior="submit"
              onSubmitEditing={verifyEmail}
            />
            {resent && (
              <AppText variant="caption" tone="secondary" accessibilityLiveRegion="polite" className="px-2">
                A new code was sent.
              </AppText>
            )}
          </View>
        )}
        {completed && error && <AppText variant="supporting" tone="error" accessibilityRole="alert">{error}</AppText>}
        <AuthAction
          label={completed ? "Continue" : "Verify email"}
          onPress={verifyEmail}
          busy={request === "verify"}
          disabled={request === "resend"}
        />
      </View>
      {!completed && (
        <Pressable
          accessibilityRole="button"
          onPress={resendCode}
          disabled={busy}
          className="mt-3 min-h-touch justify-center self-center rounded-inset border border-transparent px-2 press-feedback"
        >
          <AppText variant="caption" className="underline">
            {request === "resend" ? "Sending code…" : "Resend code"}
          </AppText>
        </Pressable>
      )}
    </AuthScreen>
  );
}
