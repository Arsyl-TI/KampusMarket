// src/screens/WishlistScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useWishlistStore } from '../store/useWishListStore';
import { useThemeStore } from '../store/useThemeStore';
import ProductCard from '../components/ProductCard';

export default function WishlistScreen({ navigation }: any) {
  const { wishlist } = useWishlistStore();
  const { isDarkMode } = useThemeStore();

  const bg = isDarkMode ? '#111827' : '#F9FAFB';
  const textMuted = isDarkMode ? '#9CA3AF' : '#6B7280';

  if (wishlist.length === 0) {
    return (
      <View style={[styles.center, { backgroundColor: bg }]}>
        <Text style={{ color: textMuted }}>Belum ada barang favorit.</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <FlatList
        data={wishlist}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={{ padding: 10 }}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        renderItem={({ item }) => (
          <ProductCard 
            {...item} 
            onPress={() => navigation.navigate('ProductDetail', { productId: item.id })} 
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});