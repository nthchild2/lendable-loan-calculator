import { createThemedStyle } from "@/utils/createThemedStyle";

const styles = createThemedStyle((theme) => ({
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.extraLarge,
    paddingTop: theme.spacing.huge,
  },
}));

export default styles;
