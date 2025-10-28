import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  ImageBackground,
} from "react-native";
import { Entypo } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

import Mocha from "../assets/Mocha.jpg";
import Americano from "../assets/Americano.jpg";
import Latte from "../assets/Latte.jpg";
import Esspresso from "../assets/Esspresso.jpg";
import CappuccinoCaramel from "../assets/CappuccinoCaramel.jpg";
import Cappuccino from "../assets/Cappuccino.jpg";
import Icedcoffee from "../assets/Icedcoffee.jpg";
import turkish from "../assets/turkish.jpg";

export default function Menu() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const coffeeProducts = [
    { id: "1", name: "Cappuccino", subtitle: "With Oat Milk", price: 35, rating: 5, category: "Cappuccino", image: Cappuccino },
    { id: "2", name: "Cappuccino Caramel", subtitle: "With Chocolate", price: 32, rating: 4.5, category: "Cappuccino Caramel", image: CappuccinoCaramel },
    { id: "3", name: "Esspresso", subtitle: "Double Shot", price: 25, rating: 4.8, category: "Esspresso", image: Esspresso },
    { id: "4", name: "Latte", subtitle: "With Vanilla", price: 30, rating: 4.6, category: "Latte", image: Latte },
    { id: "5", name: "Americano", subtitle: "Hot or Iced", price: 35, rating: 4.3, category: "Americano", image: Americano },
    { id: "6", name: "Mocha", subtitle: "With Cream", price: 40, rating: 4.7, category: "Mocha", image: Mocha },
    { id: "7", name: "Iced Coffee", subtitle: "Cold Brew", price: 30, rating: 4.4, category: "Iced Coffee", image: Icedcoffee },
    { id: "8", name: "Turkish Coffee", subtitle: "Traditional", price: 28, rating: 4.1, category: "Turkish Coffee", image: turkish },
  ];

  const filteredProducts = coffeeProducts.filter(
    (p) => (selectedCategory === "All" || p.category === selectedCategory) &&
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const categories = ["All", "Cappuccino", "Cappuccino Caramel", "Esspresso", "Latte", "Americano", "Mocha", "Iced Coffee", "Turkish Coffee"];

  const handleProductPress = (product) => router.push(`/product/${product.id}`);
  const handleGoHome = () => router.push("/");
  const handleGoToCart = () => router.push("/cart");

  return (
    <View style={styles.container}>
      <ImageBackground
        source={{ uri: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200" }}
        style={styles.backgroundImage}
        imageStyle={styles.backgroundImageStyle}
      >
        <View style={styles.overlay}>
          <ScrollView
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            <View style={styles.header}>
              <Text style={styles.headerTitle}>Find the best</Text>
              <Text style={styles.headerTitle}>Coffee for you</Text>
            </View>

            <TextInput
              style={styles.searchBar}
              placeholder="Search your favorite drink..."
              placeholderTextColor="#999"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScrollView}>
              <View style={styles.categoryTabs}>
                {categories.map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    style={[styles.categoryTab, selectedCategory === cat && styles.categoryTabActive]}
                    onPress={() => setSelectedCategory(cat)}
                  >
                    <Text style={[styles.categoryText, selectedCategory === cat && styles.categoryTextActive]}>{cat}</Text>
                    {selectedCategory === cat && <View style={styles.categoryDot} />}
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>

            <View style={styles.productsContainer}>
              {filteredProducts.map((product) => (
                <TouchableOpacity
                  key={product.id}
                  style={styles.productCard}
                  onPress={() => handleProductPress(product)}
                  activeOpacity={0.8}
                >
                  <Image source={product.image} style={styles.productImage} />
                  <View style={styles.ratingBadge}>
                    <Text style={styles.ratingText}>⭐ {product.rating}</Text>
                  </View>
                  <View style={styles.productInfo}>
                    <Text style={styles.productName}>{product.name}</Text>
                    <Text style={styles.productSubtitle}>{product.subtitle}</Text>
                    <View style={styles.priceRow}>
                      <Text style={styles.price}>MAD {product.price.toFixed(2)}</Text>
                      <TouchableOpacity
                        style={styles.addButton}
                        onPress={(e) => { e.stopPropagation(); alert(`Added ${product.name} to cart!`); }}
                      >
                        <Text style={styles.addButtonText}>+</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          <View style={[styles.bottomNav, { marginBottom: insets.bottom + 10 }]}>
            <TouchableOpacity onPress={handleGoHome} style={styles.navButton}>
              <Entypo name="home" size={28} color="#D17842" />
              <Text style={styles.navText}>Home</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleGoToCart} style={styles.navButton}>
              <Entypo name="shopping-cart" size={28} color="#D17842" />
              <Text style={styles.navText}>Cart</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}

// Styles remain almost identical to your original
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#4b4f5540" },
  backgroundImage: { flex: 1 },
  backgroundImageStyle: { opacity: 0.15 },
  overlay: { flex: 1, backgroundColor: "rgba(5,5,5,0.4)" },
  scrollView: { flex: 1, paddingHorizontal: 15 },
  scrollContent: { paddingBottom: 100 },
  header: { marginTop: 50, marginBottom: 20 },
  headerTitle: { fontSize: 32, fontWeight: "bold", color: "#FFFFFF" },
  searchBar: { backgroundColor: "#65686bff", color: "#fff", paddingHorizontal: 15, paddingVertical: 12, borderRadius: 12, fontSize: 14, marginBottom: 20 },
  categoryScrollView: { marginBottom: 20 },
  categoryTabs: { flexDirection: "row", gap: 25 },
  categoryTab: { paddingHorizontal: 4, paddingVertical: 8, alignItems: "center" },
  categoryText: { color: "#bebfc1ff", fontSize: 14, fontWeight: "500" },
  categoryTextActive: { color: "#e1a986ff", fontSize: 14, fontWeight: "bold" },
  categoryDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#D17842", marginTop: 4 },
  productsContainer: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  productCard: { width: "48%", backgroundColor: "#252A32", borderRadius: 16, marginBottom: 15, overflow: "hidden" },
  productImage: { width: "100%", height: 120, resizeMode: "cover" },
  ratingBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "#000000aa",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  ratingText: { color: "#fff", fontSize: 12, fontWeight: "600" },
  productInfo: { padding: 10 },
  productName: { color: "#fff", fontWeight: "600", fontSize: 16, marginBottom: 2 },
  productSubtitle: { color: "#bebfc1ff", fontSize: 12, marginBottom: 8 },
  priceRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  price: { color: "#e1a986ff", fontWeight: "bold", fontSize: 14 },
  addButton: {
    backgroundColor: "#D17842",
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  addButtonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  bottomNav: {
    position: "absolute",
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 10,
    backgroundColor: "#1c1c1cff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  navButton: { alignItems: "center" },
  navText: { color: "#D17842", fontSize: 12, marginTop: 4 },
});
