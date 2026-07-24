import { StyleSheet } from "react-native";
import { colors, fontFamilies, fontSizes, spacing, radii } from "@/theme";

const theme = { colors, fontFamilies, fontSizes, spacing, radii };

export type Theme = typeof theme;

export function createThemedStyle<T extends StyleSheet.NamedStyles<T>>(
  factory: (theme: Theme) => T
) {
  return StyleSheet.create(factory(theme));
}
