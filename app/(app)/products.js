import { useState } from "react";
import { FlatList, View } from "react-native";
import ProductCard from "../../src/components/ProductCard";
import data from "../../src/data/products.json";

export default function Products() {
  const [page, setPage] = useState(1);

  const products = data.products.slice(0, page * 10);

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F7FB" }}>
      <FlatList
        data={products}
        numColumns={2}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => <ProductCard item={item} />}
        onEndReached={() => setPage(page + 1)}
        onEndReachedThreshold={0.4}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
