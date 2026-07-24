import { StyleSheet } from "react-native";
import { colors, fontFamilies, fontSizes, spacing } from "@/theme";

const theme = { colors, fontFamilies, fontSizes, spacing };

export type Theme = typeof theme;

export function createThemedStyle<T extends StyleSheet.NamedStyles<T>>(
  factory: (theme: Theme) => T
) {
  return StyleSheet.create(factory(theme));
}
