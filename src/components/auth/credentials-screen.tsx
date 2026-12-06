import { Image } from "expo-image";
import { Link, useFocusEffect, useRouter } from "expo-router";
import LockKeyhole from "lucide-react-native/icons/lock-keyhole";
import Mail from "lucide-react-native/icons/mail";
import UserRound from "lucide-react-native/icons/user-round";
import { useCallback, useRef, useState, type ComponentRef } from "react";
import { Keyboard, Pressable, StyleSheet, View } from "react-native";

import { AppText } from "@/components/ui/app-text";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

import { AuthAction, AuthConfirmation, AuthScreen } from "./auth-screen";
import { useMockAuthFlow } from "./mock-auth-flow";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const providers = [
  { id: "google", name: "Google", icon: require("@/assets/brand/google-g.svg") },
  { id: "apple", name: "Apple", icon: require("@/assets/brand/apple.svg") },
] as const;

type CredentialsScreenProps = {
  mode: "sign-in" | "sign-up";
  provider?: string | string[];
};

export function CredentialsScreen({ mode, provider }: CredentialsScreenProps) {
  const router = useRouter();
  const { pendingEmail, setPendingEmail } = useMockAuthFlow();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const nameField = useRef<ComponentRef<typeof TextField>>(null);
  const emailField = useRef<ComponentRef<typeof TextField>>(null);
  const passwordField = useRef<ComponentRef<typeof TextField>>(null);

  useFocusEffect(useCallback(() => {
    setPendingEmail(null);
  }, [setPendingEmail]));

  const signingUp = mode === "sign-up";
  const socialProvider = providers.find(({ id }) => id === provider);
  const normalizedEmail = email.trim();
  const nameError = signingUp && !name.trim() ? "Enter your full name." : undefined;
  const emailError = emailPattern.test(normalizedEmail) ? undefined : "Enter a valid email address.";
  const passwordError = signingUp && password.length < 8
    ? "Use at least 8 characters."
    : !password ? "Enter your password." : undefined;

  function submit() {
    setSubmitted(true);
    if (nameError || emailError || passwordError) {
      const firstInvalidField = nameError ? nameField : emailError ? emailField : passwordField;
      firstInvalidField.current?.focus();
      return;
    }

    Keyboard.dismiss();
    setSubmitted(false);
    setPassword("");

    if (signingUp) {
      setPendingEmail(normalizedEmail);
      router.navigate("/verify-email");
    } else {
      setEmail("");
      setSignedIn(true);
    }
  }

  if (signedIn || socialProvider) {
    return (
      <AuthConfirmation
        title="Signed in"
        description={socialProvider
          ? `You signed in with ${socialProvider.name} in this demo.`
          : "You signed in to BNB in this demo."}
      />
    );
  }

  return (
    <AuthScreen
      title={signingUp ? "Create\nyour account" : "Sign in"}
      description={signingUp
        ? "Join BNB to save your stays, get personalized recommendations and access them across all your devices."
        : "Sign in to BNB to access your saved stays."}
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
            error={submitted ? emailError : undefined}
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => passwordField.current?.focus()}
          />
          <TextField
            key={pendingEmail ? "pending" : "editing"}
            ref={passwordField}
            layout="stacked"
            label="Password"
            icon={LockKeyhole}
            placeholder={signingUp ? "At least 8 characters" : "Enter your password"}
            value={password}
            onChangeText={setPassword}
            error={submitted ? passwordError : undefined}
            autoComplete={signingUp ? "new-password" : "current-password"}
            autoCapitalize="none"
            autoCorrect={false}
            secureTextEntry
            returnKeyType="done"
            submitBehavior="submit"
            onSubmitEditing={submit}
          />
        </View>
        <AuthAction label={signingUp ? "Create account" : "Sign in"} onPress={submit} />
      </View>
      <View className="mt-4 gap-3">
        <View className="flex-row items-center gap-4">
          <View className="h-px flex-1 bg-auth-divider" />
          <AppText variant="caption" tone="secondary">or</AppText>
          <View className="h-px flex-1 bg-auth-divider" />
        </View>
        {providers.map(({ id, name, icon }) => (
          <Link key={id} href={{ pathname: "/sign-in", params: { provider: id } }} replace asChild>
            <Button
              label={`Continue with ${name}`}
              variant="authProvider"
              size="sm"
              leading={
                <View className="size-6 shrink-0">
                  <Image source={icon} style={StyleSheet.absoluteFill} contentFit="contain" accessible={false} />
                </View>
              }
            />
          </Link>
        ))}
      </View>
      <View className="mt-6 flex-row flex-wrap items-center justify-center gap-x-2">
        <AppText variant="caption" tone="secondary">
          {signingUp ? "Already have an account?" : "New to BNB?"}
        </AppText>
        <Link href={signingUp ? "/sign-in" : "/sign-up"} replace asChild>
          <Pressable className="min-h-touch justify-center rounded-inset border border-transparent px-0.5 press-feedback">
            <AppText variant="caption" className="underline">
              {signingUp ? "Sign in" : "Create an account"}
            </AppText>
          </Pressable>
        </Link>
      </View>
    </AuthScreen>
  );
}
