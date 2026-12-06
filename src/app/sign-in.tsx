import { useLocalSearchParams } from "expo-router";

import { CredentialsScreen } from "@/components/auth/credentials-screen";

export default function SignIn() {
  const { provider } = useLocalSearchParams<{ provider?: string | string[] }>();

  return <CredentialsScreen mode="sign-in" provider={provider} />;
}
