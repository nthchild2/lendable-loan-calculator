import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Button from "@/components/Button/Button";
import styles from "./GetYourQuote.styles";

interface GetYourQuoteProps {
  onPress: () => void;
}

const GetYourQuote = ({ onPress }: GetYourQuoteProps) => {
  return (
    <View style={styles.bar}>
      <SafeAreaView edges={["bottom"]} style={styles.safeArea}>
        <Button
          title="Get your quote »"
          onPress={onPress}
          accessibilityHint="Opens a summary of your current quote"
        />
      </SafeAreaView>
    </View>
  );
};

export default GetYourQuote;
