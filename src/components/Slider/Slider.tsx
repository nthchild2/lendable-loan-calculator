import CommunitySlider, { SliderProps } from "@react-native-community/slider";
import { colors } from "@/theme";
import styles from "./Slider.styles";

const Slider = (props: SliderProps) => {
  return (
    <CommunitySlider
      minimumTrackTintColor={colors.trackLight}
      maximumTrackTintColor={colors.trackLight}
      thumbTintColor={colors.primary}
      thumbSize={32}
      style={styles.slider}
      {...props}
    />
  );
};

export default Slider;
