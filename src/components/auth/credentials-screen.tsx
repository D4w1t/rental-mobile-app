import { useSignIn, useSignUp } from "@clerk/expo";
import { Image } from "expo-image";
import { Link, useNavigation, useRouter } from "expo-router";
import LockKeyhole from "lucide-react-native/icons/lock-keyhole";
import Mail from "lucide-react-native/icons/mail";
import UserRound from "lucide-react-native/icons/user-round";
import { useRef, useState, type ComponentRef } from "react";
import { Keyboard, Pressable, StyleSheet, View } from "react-native";

import { AppText } from "@/components/ui/app-text";
import { Button } from "@/components/ui/button";
import { InlineAlert } from "@/components/ui/inline-alert";
import { TextField } from "@/components/ui/text-field";

import { getAuthError, type EmailVerificationFlow } from "./auth-flow";
import { AuthAction, AuthScreen } from "./auth-screen";
import { useSocialSignIn } from "./use-social-sign-in";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const providers = [
  { id: "google", name: "Google", icon: require("@/assets/brand/google-g.svg") },
  { id: "apple", name: "Apple", icon: require("@/assets/brand/apple.svg") },
] as const;

type CredentialsScreenProps = {
  mode: "sign-in" | "sign-up";
};

type SocialProvider = (typeof providers)[number]["id"];
type AuthRequest = "credentials" | SocialProvider;

export function CredentialsScreen({ mode }: CredentialsScreenProps) {
  const router = useRouter();
  const navigation = useNavigation();
  const { signIn } = useSignIn();
  const { signUp } = useSignUp();
  const signInWith = useSocialSignIn();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [useEmailCode, setUseEmailCode] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [request, setRequest] = useState<AuthRequest | null>(null);
  const [error, setError] = useState<string>();
  const requestInProgress = useRef(false);
  const nameField = useRef<ComponentRef<typeof TextField>>(null);
  const emailField = useRef<ComponentRef<typeof TextField>>(null);
  const passwordField = useRef<ComponentRef<typeof TextField>>(null);

  const signingUp = mode === "sign-up";
  const busy = request !== null;
  const normalizedEmail = email.trim();
  const nameError = signingUp && !name.trim() ? "Enter your full name." : undefined;
  const emailError = emailPattern.test(normalizedEmail) ? undefined : "Enter a valid email address.";
  const passwordError = !useEmailCode && signingUp && password.length < 8
    ? "Use at least 8 characters."
    : !useEmailCode && !password ? "Enter your password." : undefined;

  async function runRequest(action: AuthRequest, run: () => Promise<void>, fallback: string) {
    if (requestInProgress.current) return;

    requestInProgress.current = true;
    setRequest(action);
    setError(undefined);
    Keyboard.dismiss();

    try {
      await run();
    } catch (error) {
      setError(getAuthError(error, fallback));
    } finally {
      requestInProgress.current = false;
      setRequest(null);
    }
  }

  function openVerification(flow: EmailVerificationFlow) {
    setPassword("");
    setSubmitted(false);

    if (navigation.isFocused()) {
      router.push({ pathname: "/verify-email", params: { flow } });
    }
  }

  async function startSignUp() {
    const [firstName, ...lastNames] = name.trim().split(/\s+/);
    await signUp.reset();
    const { error } = await signUp.password({
      emailAddress: normalizedEmail,
      password,
      firstName,
      lastName: lastNames.join(" ") || undefined,
    });
    if (error) throw error;
    if (!navigation.isFocused()) return;

    if (signUp.status === "complete") {
      const { error } = await signUp.finalize();
      if (error) throw error;
      return;
    }

    if (signUp.status === "missing_requirements" && signUp.unverifiedFields.includes("email_address")) {
      const { error } = await signUp.verifications.sendEmailCode();
      if (error) throw error;
      openVerification("sign-up");
      return;
    }

    setError("Your account requires another step. Review your details and try again.");
  }

  async function startSignIn() {
    await signIn.reset();
    const { error } = useEmailCode
      ? await signIn.emailCode.sendCode({ emailAddress: normalizedEmail })
      : await signIn.password({ emailAddress: normalizedEmail, password });
    if (error) throw error;
    if (!navigation.isFocused()) return;

    if (signIn.status === "complete") {
      const { error } = await signIn.finalize();
      if (error) throw error;
      return;
    }

    if (useEmailCode && signIn.status === "needs_first_factor") {
      openVerification("email-code");
      return;
    }

    if ((signIn.status === "needs_client_trust" || signIn.status === "needs_second_factor") &&
      signIn.supportedSecondFactors.some(({ strategy }) => strategy === "email_code")) {
      const { error } = await signIn.mfa.sendEmailCode();
      if (error) throw error;
      openVerification("email-challenge");
      return;
    }

    setError("This account requires another sign-in step. Try a different sign-in method.");
  }

  function submit() {
    if (requestInProgress.current) return;

    setSubmitted(true);
    setError(undefined);
    if (nameError || emailError || passwordError) {
      const firstInvalidField = nameError ? nameField : emailError ? emailField : passwordField;
      firstInvalidField.current?.focus();
      return;
    }

    void runRequest(
      "credentials",
      signingUp ? startSignUp : startSignIn,
      signingUp ? "Couldn’t create your account. Try again." : "Couldn’t sign in. Try again.",
    );
  }

  function changeSignInMethod() {
    if (requestInProgress.current) return;

    setUseEmailCode((current) => !current);
    setPassword("");
    setSubmitted(false);
    setError(undefined);
  }

  function continueWith(provider: SocialProvider, label: string) {
    void runRequest(provider, async () => {
      setError(await signInWith(`oauth_${provider}`));
    }, `Couldn’t sign in with ${label}. Try again.`);
  }

  return (
    <AuthScreen
      title={signingUp ? "Create\nyour account" : "Sign in"}
      description={signingUp
        ? "Join BNB to save your stays, get personalized recommendations and access them across all your devices."
        : "Sign in to BNB to access your saved stays."}
      backDisabled={busy}
    >
      <View className="gap-5">
        <View className="gap-3.5">
          {signingUp && (
            <TextField
              ref={nameField}
              layout="stacked"
              label="Full name"
              icon={UserRound}
              placeholder="e.g. Adrian Hajdin"
              value={name}
              onChangeText={setName}
              editable={!busy}
              error={submitted ? nameError : undefined}
              autoComplete="name"
              autoCapitalize="words"
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => emailField.current?.focus()}
            />
          )}
          <TextField
            ref={emailField}
            layout="stacked"
            label="Email address"
            icon={Mail}
            placeholder="you@example.com"
            value={email}
            onChangeText={setEmail}
            editable={!busy}
            error={submitted ? emailError : undefined}
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType={useEmailCode ? "done" : "next"}
            submitBehavior="submit"
            onSubmitEditing={useEmailCode ? submit : () => passwordField.current?.focus()}
          />
          {!useEmailCode && (
            <TextField
              ref={passwordField}
              layout="stacked"
              label="Password"
              icon={LockKeyhole}
              placeholder={signingUp ? "At least 8 characters" : "Enter your password"}
              value={password}
              onChangeText={setPassword}
              editable={!busy}
              error={submitted ? passwordError : undefined}
              autoComplete={signingUp ? "new-password" : "current-password"}
              autoCapitalize="none"
              autoCorrect={false}
              secureTextEntry
              returnKeyType="done"
              submitBehavior="submit"
              onSubmitEditing={submit}
            />
          )}
        </View>
        {error && <InlineAlert tone="error" message={error} />}
        <AuthAction
          label={signingUp ? "Create account" : useEmailCode ? "Send code" : "Sign in"}
          busy={request === "credentials"}
          disabled={busy && request !== "credentials"}
          onPress={submit}
        />
      </View>
      {!signingUp && (
        <Pressable
          accessibilityRole="button"
          onPress={changeSignInMethod}
          disabled={busy}
          className="mt-1 min-h-touch justify-center self-center rounded-inset border border-transparent px-2 press-feedback"
        >
          <AppText variant="caption" className="underline">
            {useEmailCode ? "Use a password instead" : "Use a code instead"}
          </AppText>
        </Pressable>
      )}
      <View className="mt-4 gap-3">
        <View className="flex-row items-center gap-4">
          <View className="h-px flex-1 bg-auth-divider" />
          <AppText variant="caption" tone="secondary">or</AppText>
          <View className="h-px flex-1 bg-auth-divider" />
        </View>
        {providers.map(({ id, name, icon }) => (
          <Button
            key={id}
            label={`Continue with ${name}`}
            variant="authProvider"
            size="sm"
            busy={request === id}
            disabled={busy && request !== id}
            onPress={() => continueWith(id, name)}
            leading={
              <View className="size-6 shrink-0">
                <Image source={icon} style={StyleSheet.absoluteFill} contentFit="contain" accessible={false} />
              </View>
            }
          />
        ))}
      </View>
      <View className="mt-6 flex-row flex-wrap items-center justify-center gap-x-2">
        <AppText variant="caption" tone="secondary">
          {signingUp ? "Already have an account?" : "New to BNB?"}
        </AppText>
        <Link href={signingUp ? "/sign-in" : "/sign-up"} replace asChild>
          <Pressable disabled={busy} className="min-h-touch justify-center rounded-inset border border-transparent px-0.5 press-feedback">
            <AppText variant="caption" className="underline">
              {signingUp ? "Sign in" : "Create an account"}
            </AppText>
          </Pressable>
        </Link>
      </View>
      <View nativeID="clerk-captcha" />
    </AuthScreen>
  );
}
