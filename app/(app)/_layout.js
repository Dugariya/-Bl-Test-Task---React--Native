import { Stack, useRouter } from "expo-router";
import { Text, TouchableOpacity } from "react-native";

import { useSelector } from "react-redux";

export default function AppLayout() {
  const router = useRouter();
  const cartCount = useSelector(state => state.cart.items.length);

  return (
    <Stack>
      <Stack.Screen
        name="products"
        options={{
          title: "Products",
          headerRight: () => (
            <TouchableOpacity
              style={{ marginRight: 15 }}
              onPress={() => router.push("/(app)/cart")}
            >
              <Text style={{ fontSize: 16 }}>
                🛒 {cartCount}
              </Text>
            </TouchableOpacity>
          ),
        }}
      />

      <Stack.Screen name="cart" options={{ title: "Cart" }} />
      <Stack.Screen name="checkout" options={{ title: "Checkout" }} />
    </Stack>
  );
}
