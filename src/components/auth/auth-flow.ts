import { isClerkAPIResponseError } from "@clerk/expo";

export type EmailVerificationFlow = "sign-up" | "email-code" | "email-challenge";

export function getAuthError(error: unknown, fallback: string) {
  if (isClerkAPIResponseError(error)) {
    const firstError = error.errors[0];
    return firstError?.longMessage ?? firstError?.message ?? fallback;
  }

  return fallback;
}
