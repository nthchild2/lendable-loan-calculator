import { createThemedStyle } from "@/utils/createThemedStyle";

const styles = createThemedStyle((theme) => ({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: theme.spacing.extraLarge,
  },
  card: {
    width: "100%",
    backgroundColor: theme.colors.white,
    borderRadius: theme.radii.large,
    padding: theme.spacing.huge,
    gap: theme.spacing.large,
  },
  title: {
    fontFamily: theme.fontFamilies.semibold,
    fontSize: theme.fontSizes.label,
    color: theme.colors.textPrimary,
  },
  details: {
    gap: theme.spacing.small,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  label: {
    fontFamily: theme.fontFamilies.regular,
    fontSize: theme.fontSizes.label,
    color: theme.colors.textSecondary,
  },
  value: {
    fontFamily: theme.fontFamilies.regular,
    fontSize: theme.fontSizes.label,
    color: theme.colors.textPrimary,
  },
}));

export default styles;
