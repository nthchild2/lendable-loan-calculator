import CommunitySlider, { SliderProps } from "@react-native-community/slider";

interface CustomSliderProps extends SliderProps {
  stepper?: boolean;
}

const Slider = (props: CustomSliderProps) => {
  const { stepper = false, ...rest } = props;

  return <CommunitySlider {...rest} />;
};

export default Slider;
