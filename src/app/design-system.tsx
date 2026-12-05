const Preview = __DEV__
  // eslint-disable-next-line @typescript-eslint/no-require-imports -- Metro can discard the preview in production.
  ? (require("@/components/dev/design-system-preview") as typeof import("@/components/dev/design-system-preview")).DesignSystemPreview
  : null;

export default function DesignSystemRoute() {
  return Preview ? <Preview /> : null;
}
