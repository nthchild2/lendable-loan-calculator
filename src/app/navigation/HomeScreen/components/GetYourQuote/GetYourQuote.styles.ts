import { createThemedStyle } from "@/utils/createThemedStyle";

const styles = createThemedStyle((theme) => ({
  bar: {
    backgroundColor: "#000000",
    width: "100%",
  },
  safeArea: {
    paddingHorizontal: theme.spacing.extraLarge,
    paddingVertical: theme.spacing.large,
  },
}));

export default styles;
