import { createThemedStyle } from "@/utils/createThemedStyle";

const styles = createThemedStyle((theme) => ({
  card: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.radii.large,
    overflow: "hidden",
  },
  topSection: {
    padding: theme.spacing.huge,
    gap: theme.spacing.huge,
  },
  field: {
    gap: theme.spacing.medium,
  },
  row: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: theme.spacing.small,
  },
  label: {
    fontFamily: theme.fontFamilies.regular,
    fontSize: theme.fontSizes.label,
    color: theme.colors.textPrimary,
  },
  value: {
    fontFamily: theme.fontFamilies.light,
    fontSize: theme.fontSizes.value,
    color: theme.colors.textSecondary,
  },
  resultsSection: {
    flexDirection: "row",
    backgroundColor: theme.colors.resultBackground,
    paddingVertical: theme.spacing.extraLarge,
  },
  resultColumn: {
    flex: 1,
    alignItems: "center",
    gap: theme.spacing.extraSmall,
  },
  resultValue: {
    fontFamily: theme.fontFamilies.light,
    fontSize: theme.fontSizes.resultValue,
    color: theme.colors.textSecondary,
  },
  resultLabel: {
    fontFamily: theme.fontFamilies.regular,
    fontSize: theme.fontSizes.resultLabel,
    color: theme.colors.textPrimary,
  },
}));

export default styles;
