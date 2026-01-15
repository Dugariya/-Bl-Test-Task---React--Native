import { useRouter } from "expo-router";
import {
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../../src/redux/cartSlice";

export default function Checkout() {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const router = useRouter();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const placeOrder = () => {
    Alert.alert(
      "Confirm Order",
      "Payment Method: Cash on Delivery",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Confirm",
          onPress: () => {
            dispatch(clearCart());
            router.replace("/success");
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Order Summary</Text>

      <FlatList
        data={cartItems}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text>{item.title} × {item.qty}</Text>
            <Text>₹{item.price * item.qty}</Text>
          </View>
        )}
      />

      <View style={styles.paymentBox}>
        <Text style={styles.paymentTitle}>Payment Method</Text>
        <View style={styles.codBox}>
          <Text style={styles.codText}>Cash on Delivery</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.total}>Total: ₹{total}</Text>

        <TouchableOpacity
          style={styles.orderBtn}
          onPress={placeOrder}
        >
          <Text style={styles.orderText}>Place Order</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
    padding: 16,
  },
  heading: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginVertical: 4,
  },
  paymentBox: {
    marginTop: 20,
  },
  paymentTitle: {
    fontWeight: "700",
    marginBottom: 6,
  },
  codBox: {
    backgroundColor: "#DCFCE7",
    padding: 12,
    borderRadius: 10,
  },
  codText: {
    color: "#166534",
    fontWeight: "600",
  },
  footer: {
    marginTop: "auto",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
  },
  total: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },
  orderBtn: {
    backgroundColor: "#2563EB",
    padding: 14,
    borderRadius: 12,
  },
  orderText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
  },
});
