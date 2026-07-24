import { createThemedStyle } from "@/utils/createThemedStyle";

const styles = createThemedStyle((theme) => ({
  button: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radii.small,
    paddingVertical: theme.spacing.large,
    alignItems: "center",
  },
  buttonText: {
    fontFamily: theme.fontFamilies.semibold,
    fontSize: theme.fontSizes.button,
    color: theme.colors.white,
  },
}));

export default styles;
