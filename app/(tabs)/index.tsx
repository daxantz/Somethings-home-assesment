import { useRouter } from "expo-router";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

import { SafeAreaView } from "react-native-safe-area-context";
const ITEM_HEIGHT = 40;
const MESSAGES = [
  "loves music & art",
  "Values alone time",
  "dealing with family stuff",
  "a night owl",
  "enjoys deep friendships",
  "likes to be silly",
];
export default function HomeScreen() {
  const activeIndex = useSharedValue(0);
  const router = useRouter();

  useEffect(() => {
    const interval = setInterval(() => {
      activeIndex.value = (activeIndex.value + 1) % MESSAGES.length;

      if (activeIndex.value >= MESSAGES.length - 1) {
        clearInterval(interval);
        router.push("/explore");
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [activeIndex, router]);
  return (
    <SafeAreaView style={styles.titleContainer}>
      <Text style={styles.title}>
        Just a moment while we find your match...
      </Text>
      <View style={styles.messageContainer}>
        {MESSAGES.map((message, index) => (
          <AnimatedMessage
            key={index}
            message={message}
            index={index}
            activeIndex={activeIndex}
          />
        ))}
      </View>
    </SafeAreaView>
  );
}
type AnimatedMessageProps = {
  message: string;
  index: number;
  activeIndex: SharedValue<number>;
};
function AnimatedMessage({
  message,
  index,
  activeIndex,
}: AnimatedMessageProps) {
  const animatedStyle = useAnimatedStyle(() => {
    const distanceFromCenter = index - activeIndex.value;
    const translateY = withSpring(distanceFromCenter * ITEM_HEIGHT, {
      stiffness: 700,
      damping: 70,
    });

    const opacity = withTiming(distanceFromCenter === 0 ? 1 : 0.2, {
      duration: 600,
    });
    const backgroundColor = distanceFromCenter === 0 ? "white" : "none";
    const borderRadius = withTiming(distanceFromCenter === 0 ? 1000 : 0, {
      duration: 600,
    });

    return {
      transform: [
        {
          translateY,
        },
      ],
      backgroundColor,
      opacity,
      borderRadius,
    };
  });
  return (
    <Animated.View style={[animatedStyle, styles.animatedText]}>
      <Text>{message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginTop: 20,
  },
  messageContainer: {
    marginTop: 350,

    alignItems: "center",
  },
  animatedText: {
    paddingHorizontal: 24,
    height: ITEM_HEIGHT,
    justifyContent: "center",
    borderRadius: 20,

    fontWeight: "400",
    fontSize: 16,
    position: "absolute",
  },
});
