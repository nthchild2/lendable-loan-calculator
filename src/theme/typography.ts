// Font family names as registered with `useFonts` from @expo-google-fonts/open-sans.
// Open Sans isn't a system font, so each weight is its own family, not a `fontWeight` variant.
export const fontFamilies = {
  light: "OpenSans_300Light",
  regular: "OpenSans_400Regular",
  semibold: "OpenSans_600SemiBold",
} as const;

export const fontSizes = {
  label: 15,
  value: 25,
  resultLabel: 11,
  resultValue: 35,
  button: 15,
} as const;
