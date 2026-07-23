import Slider from "@/components/Slider/Slider";
import {Button, Text, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import styles from "./HomeScreen.styles";

export default function HomeScreen() {
    return (
        <>
            <SafeAreaView style={styles.safeArea}>
                <Text>I want to borrow $3999</Text>
                <Slider/>
                <Text> over many many years</Text>
                <Slider/>
            </SafeAreaView>
            <View
                style={{
                    backgroundColor: "black",
                    width: "100%",
                }}
            >
                <SafeAreaView
                    style={{justifyContent: "center", alignItems: "center"}}
                >
                    <Button title={"Get Your Quote"}/>
                </SafeAreaView>
            </View>
        </>
    );
}
