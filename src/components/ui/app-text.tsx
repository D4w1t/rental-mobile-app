import { createContext, use } from "react";
import { Text, type TextProps } from "react-native";

export const AppFontsLoaded = createContext(true);

const textStyles = {
  display: ["text-display tracking-display lg:text-display-wide", "bold"],
  heading: ["text-heading tracking-heading lg:text-heading-wide", "bold"],
  body: ["text-body", "regular"],
  caption: ["text-caption", "medium"],
  button: ["text-button", "medium"],
  cardTitle: ["text-card-title tracking-heading", "bold"],
  price: ["text-price", "bold"],
  supporting: ["text-supporting", "regular"],
  onboardingTitle: ["text-onboarding-title tracking-heading", "bold"],
  onboardingBody: ["text-onboarding-body", "regular"],
  authTitle: ["text-onboarding-title tracking-display", "bold"],
  authIntro: ["text-auth-intro", "regular"],
  authAction: ["text-button", "bold"],
} as const;

const brandFaces = {
  regular: "font-jakarta-regular",
  medium: "font-jakarta-medium",
  bold: "font-jakarta-bold",
};

const systemFaces = {
  regular: "font-sans font-normal",
  medium: "font-sans font-medium",
  bold: "font-sans font-bold",
};

const tones = {
  primary: "text-ink",
  secondary: "text-ink-secondary",
  muted: "text-ink-muted",
  inverse: "text-surface",
  policy: "text-policy-ink",
  success: "text-success-ink",
  error: "text-error-ink",
  superhost: "text-superhost-ink",
};

export type AppTextProps = TextProps & {
  variant?: keyof typeof textStyles;
  tone?: keyof typeof tones;
};

export function AppText({
  variant = "body",
  tone = "primary",
  className = "",
  ...props
}: AppTextProps) {
  const fontsLoaded = use(AppFontsLoaded);
  const [ramp, face] = textStyles[variant];
  const font = fontsLoaded ? brandFaces[face] : systemFaces[face];

  return <Text className={`${ramp} ${font} ${tones[tone]} ${className}`} {...props} />;
}
