import { useSSO } from "@clerk/expo";
import { isRunningInExpoGo } from "expo";
import Constants from "expo-constants";
import { createURL } from "expo-linking";

const callbackPath = "sso-callback";
const nativeCallback = `bnb://${callbackPath}`;

function getRedirectUrl() {
  if (process.env.EXPO_OS === "web") return createURL(callbackPath);
  if (!isRunningInExpoGo() && !Constants.expoVersion) return nativeCallback;

  // Expo Go can inherit BNB's scheme from the project config. Use the running project URL.
  const projectUrl = new URL(Constants.manifest2?.launchAsset.url ?? Constants.linkingUri);
  if (!projectUrl.host) throw new Error("Expo Go did not provide a project address for social sign-in.");

  const scheme = projectUrl.protocol === "https:" || projectUrl.protocol === "exps:" ? "exps" : "exp";
  return `${scheme}://${projectUrl.host}/--/${callbackPath}`;
}

export function useSocialSignIn() {
  const { startSSOFlow } = useSSO();

  return async (strategy: "oauth_google" | "oauth_apple") => {
    const redirectUrl = getRedirectUrl();
    const { createdSessionId, setActive, authSessionResult } = await startSSOFlow({ strategy, redirectUrl });

    if (createdSessionId && setActive) {
      await setActive({ session: createdSessionId });
      return;
    }

    if (authSessionResult?.type !== "cancel" && authSessionResult?.type !== "dismiss") {
      return "Social sign-in couldn’t be completed. Try again or sign in with email.";
    }
  };
}
