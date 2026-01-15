import { useRouter } from "expo-router";
import LottieView from "lottie-react-native";
import { useEffect, useRef } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Success() {
  const animationRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    animationRef.current?.play();

    const timer = setTimeout(() => {
      router.replace("/(app)/products");
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <LottieView
        ref={animationRef}
        source={require("../assets/animations/success.json")}
        style={styles.animation}
        loop={false}
      />

      <Text style={styles.title}>Order Placed Successfully 🎉</Text>
      <Text style={styles.subtitle}>
        Your order will be delivered soon (COD)
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  animation: {
    width: 220,
    height: 220,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginTop: 20,
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginTop: 6,
    textAlign: "center",
  },
});
