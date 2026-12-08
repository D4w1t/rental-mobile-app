import { useLocalSearchParams } from "expo-router";

import { EmailVerificationScreen } from "@/components/auth/email-verification-screen";

export default function VerifyEmail() {
  const { flow } = useLocalSearchParams<{ flow?: string | string[] }>();

  return <EmailVerificationScreen flow={flow} />;
}
