import { Pressable, PressableProps, Text } from "react-native";
import styles from "./Button.styles";

interface ButtonProps extends PressableProps {
  title: string;
}

const Button = ({ title, ...rest }: ButtonProps) => {
  return (
    <Pressable accessibilityRole="button" style={styles.button} {...rest}>
      <Text style={styles.buttonText}>{title}</Text>
    </Pressable>
  );
};

export default Button;
