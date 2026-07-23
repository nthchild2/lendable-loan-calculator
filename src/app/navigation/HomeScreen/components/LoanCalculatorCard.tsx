import Slider from "@/components/Slider/Slider";
import { Text, View } from "react-native";

const LoanCalculatorCard = () => {
  return (
    <View>
      <Text>I want to borrow $3999</Text>
      <Slider />
      <Text> over many many years</Text>
      <Slider stepper />
    </View>
  );
};

export default LoanCalculatorCard;
