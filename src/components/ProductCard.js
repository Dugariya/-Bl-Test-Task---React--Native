import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  decrementQty,
  incrementQty
} from "../redux/cartSlice";

export default function ProductCard({ item }) {
  const dispatch = useDispatch();
    const router = useRouter();

  const cartItem = useSelector((state) =>
    state.cart.items.find((i) => i.id === item.id)
  );

  return (
     <TouchableOpacity
      activeOpacity={0.8}
      style={styles.card}
      onPress={() => router.push(`/(app)/product/${item.id}`)}
    >
      <Image
        source={{ uri: item.thumbnail }}
        style={styles.image}
        resizeMode="contain"
      />

      <Text style={styles.title} numberOfLines={1}>
        {item.title}
      </Text>

      <Text style={styles.brand}>{item.brand}</Text>

      <View style={styles.priceRow}>
        <Text style={styles.price}>₹{item.price}</Text>
        <Text style={styles.discount}>{item.discountPercentage}% OFF</Text>
      </View>

      <Text style={styles.rating}>⭐ {item.rating}</Text>

      {!cartItem ? (
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => dispatch(addToCart(item))}
        >
          <Text style={styles.addText}>Add to Cart</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.qtyRow}>
          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => dispatch(decrementQty(item.id))}
          >
            <Text style={styles.qtyText}>−</Text>
          </TouchableOpacity>

          <Text style={styles.qty}>{cartItem.qty}</Text>

          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => dispatch(incrementQty(item.id))}
          >
            <Text style={styles.qtyText}>+</Text>
          </TouchableOpacity>
        </View>
      )}
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 12,
    margin: 8,
    width: "47%",
    elevation: 4,
  },
  image: {
    height: 100,
    marginBottom: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
  },
  brand: {
    fontSize: 12,
    color: "#666",
  },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 4,
  },
  price: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2563EB",
  },
  discount: {
    fontSize: 12,
    color: "green",
  },
  rating: {
    fontSize: 12,
    marginBottom: 6,
  },
  addBtn: {
    backgroundColor: "#2563EB",
    paddingVertical: 8,
    borderRadius: 8,
  },
  addText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "600",
  },
  qtyRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  qtyBtn: {
    backgroundColor: "#E5E7EB",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 6,
  },
  qtyText: {
    fontSize: 18,
    fontWeight: "600",
  },
  qty: {
    fontSize: 16,
    fontWeight: "600",
  },
});
