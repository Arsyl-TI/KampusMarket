// src/components/ProductCard.tsx
import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatToRupiah } from '../utils/format';
import { useThemeStore } from '../store/useThemeStore';
import { useWishlistStore } from '../store/useWishListStore'; // <-- Import Wishlist Store

interface ProductCardProps {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  category: string;
  onPress: () => void;
}

export default function ProductCard({ id, title, price, thumbnail, category, onPress }: ProductCardProps) {
  const { isDarkMode } = useThemeStore();
  const { toggleWishlist, isInWishlist } = useWishlistStore(); // <-- Panggil fungsi wishlist

  const isFavorited = isInWishlist(id); // Cek status favorit

  const cardBg = isDarkMode ? '#1F2937' : '#FFFFFF';
  const textColor = isDarkMode ? '#F9FAFB' : '#1F2937';
  const categoryColor = isDarkMode ? '#9CA3AF' : '#6B7280';
  const shadowOpacity = isDarkMode ? 0.3 : 0.1;

  return (
    <TouchableOpacity style={[styles.cardContainer, { backgroundColor: cardBg, shadowOpacity }]} onPress={onPress} activeOpacity={0.9}>
      
      {/* Gambar dan Tombol Favorit Melayang */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: thumbnail }} style={styles.image} resizeMode="cover" />
        <TouchableOpacity 
          style={styles.favoriteBtn} 
          onPress={() => toggleWishlist({ id, title, price, thumbnail, category })}
        >
          <Ionicons name={isFavorited ? 'heart' : 'heart-outline'} size={20} color={isFavorited ? '#EF4444' : '#6B7280'} />
        </TouchableOpacity>
      </View>

      <View style={styles.infoContainer}>
        <Text style={[styles.category, { color: categoryColor }]}>{category}</Text>
        <Text style={[styles.title, { color: textColor }]} numberOfLines={2}>{title}</Text>
        <Text style={styles.price}>{formatToRupiah(price)}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    flex: 1, borderRadius: 12, margin: 6,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowRadius: 4, elevation: 3,
    overflow: 'hidden',
  },
  imageContainer: { position: 'relative' },
  image: { width: '100%', height: 150, backgroundColor: '#4B5563' },
  favoriteBtn: {
    position: 'absolute', top: 8, right: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 6, borderRadius: 20,
  },
  infoContainer: { padding: 12 },
  category: { fontSize: 10, textTransform: 'uppercase', fontWeight: '600', marginBottom: 4 },
  title: { fontSize: 14, fontWeight: '700', marginBottom: 6, minHeight: 40 },
  price: { fontSize: 14, fontWeight: 'bold', color: '#3B82F6' },
});