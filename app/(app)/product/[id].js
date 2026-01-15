import { Stack, useLocalSearchParams } from "expo-router";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import data from "../../../src/data/products.json";
import {
    addToCart,
    decrementQty,
    incrementQty,
} from "../../../src/redux/cartSlice";

export default function ProductDetail() {
  const { id } = useLocalSearchParams();
  const dispatch = useDispatch();

  const product = data.products.find((item) => item.id === Number(id));

  const cartItem = useSelector((state) =>
    state.cart.items.find((i) => i.id === product?.id)
  );

  if (!product) {
    return <Text>Product not found</Text>;
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: product.title,
          headerBackTitleVisible: false,
        }}
      />

      <ScrollView style={styles.container}>
        <Image
          source={{ uri: product.thumbnail ||"https://via.placeholder.com/300" }}
          style={styles.image}
          resizeMode="contain"
        />

        <View style={styles.content}>
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.brand}>{product.brand}</Text>

          <View style={styles.row}>
            <Text style={styles.price}>₹{product.price}</Text>
            <Text style={styles.discount}>
              {product.discountPercentage}% OFF
            </Text>
          </View>

          <Text style={styles.rating}>⭐ {product.rating}</Text>

          <Text style={styles.descTitle}>Description</Text>
          <Text style={styles.desc}>{product.description}</Text>

          {!cartItem ? (
            <TouchableOpacity
              style={styles.addBtn}
              onPress={() => dispatch(addToCart(product))}
            >
              <Text style={styles.addText}>Add to Cart</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.qtyRow}>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => dispatch(decrementQty(product.id))}
              >
                <Text style={styles.qtyText}>−</Text>
              </TouchableOpacity>

              <Text style={styles.qty}>{cartItem.qty}</Text>

              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => dispatch(incrementQty(product.id))}
              >
                <Text style={styles.qtyText}>+</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    </>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },
  image: {
    height: 280,
    backgroundColor: "#fff",
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
  },
  brand: {
    color: "#666",
    marginVertical: 4,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 8,
  },
  price: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2563EB",
  },
  discount: {
    color: "green",
    fontWeight: "600",
  },
  rating: {
    marginBottom: 10,
  },
  descTitle: {
    fontWeight: "700",
    marginTop: 10,
  },
  desc: {
    color: "#444",
    marginVertical: 6,
  },
  addBtn: {
    backgroundColor: "#2563EB",
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
  },
  addText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
  },
  qtyRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
  },
  qtyBtn: {
    backgroundColor: "#E5E7EB",
    padding: 12,
    borderRadius: 8,
  },
  qtyText: {
    fontSize: 18,
    fontWeight: "600",
  },
  qty: {
    fontSize: 18,
    fontWeight: "600",
  },
});
