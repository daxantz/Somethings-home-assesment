import { useEffect } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

export default function TabTwoScreen() {
  const rotation = useSharedValue(-50);

  useEffect(() => {
    rotation.value = withTiming(0, { duration: 1000 });
  }, [rotation]);
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          rotate: `${rotation.value}deg`,
        },
      ],
    };
  });
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.headerContainer}>
          <Text style={styles.title}>Meet Sam</Text>
          <Text style={styles.text}>We think you’ll really click.</Text>
        </View>
        <Animated.Image
          source={require("../../assets/images/react-logo.png")}
          style={[{ width: 200, height: 200 }, animatedStyle]}
        />
        <Box>
          <Text>What i’m working on...</Text>
          <View style={{ flexDirection: "row" }}>
            <Text>
              Figuring out who I am, managing anxiety, and learning how to ask
              for help when I need it.
            </Text>
          </View>
        </Box>
        <Box>
          <Text>Advice to my younger self</Text>
          <View style={{ flexDirection: "row" }}>
            <Text>
              You don’t have to look a certain way to be worthy. You already
              are.
            </Text>
          </View>
        </Box>
      </ScrollView>
    </SafeAreaView>
  );
}

function Box({ children }: { children: React.ReactNode }) {
  return <View style={styles.box}>{children}</View>;
}
const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  headerContainer: {
    gap: 8,
    alignItems: "center",
    marginBottom: 24,
    marginTop: 140,
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
  },
  text: {
    fontSize: 16,
    fontWeight: "400",
    color: "#58534C",
  },
  box: {
    padding: 20,
    borderWidth: 1,
    borderColor: "#58534C",
    borderRadius: 16,
    marginTop: 40,
    gap: 12,
  },
  image: {
    width: 20,
    height: 20,
  },
});
