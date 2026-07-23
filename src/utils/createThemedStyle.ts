import { StyleSheet } from "react-native";
import { colors, fontFamilies, fontSizes } from "@/theme";

const theme = { colors, fontFamilies, fontSizes };

export type Theme = typeof theme;

export function createThemedStyle<T extends StyleSheet.NamedStyles<T>>(
  factory: (theme: Theme) => T
) {
  return StyleSheet.create(factory(theme));
}
