import { createThemedStyle } from "@/utils/createThemedStyle";

const styles = createThemedStyle(() => ({
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    height: "100%",
  },
}));

export default styles;
