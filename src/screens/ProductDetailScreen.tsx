// src/screens/ProductDetailScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, ActivityIndicator, Dimensions, Alert, TouchableOpacity, Share } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useQuery } from '@tanstack/react-query';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { HomeStackParamList } from '../navigation/types';
import { formatToRupiah } from '../utils/format';
import { useCartStore } from '../store/useCartStore';
import { useThemeStore } from '../store/useThemeStore';
import CustomModal from '../components/CustomModal';
import { useState } from 'react';
import { useWishlistStore } from '../store/useWishListStore';

const { width } = Dimensions.get('window');
type Props = NativeStackScreenProps<HomeStackParamList, 'ProductDetail'>;

export default function ProductDetailScreen({ route, navigation }: Props) {
  const { productId } = route.params;
  const addToCart = useCartStore((state) => state.addToCart);
  const { isDarkMode } = useThemeStore();
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const insets = useSafeAreaInsets();
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  const theme = {
    bg: isDarkMode ? '#111827' : '#FFFFFF',
    card: isDarkMode ? '#1F2937' : '#F3F4F6',
    text: isDarkMode ? '#F9FAFB' : '#111827',
    textMuted: isDarkMode ? '#9CA3AF' : '#6B7280',
    border: isDarkMode ? '#374151' : '#E5E7EB',
    primary: isDarkMode ? '#60A5FA' : '#2563EB',
    bottomBarBg: isDarkMode ? '#1F2937' : '#FFFFFF',
  };

  const { data: product, isLoading, isError, refetch } = useQuery({
    queryKey: ['product', productId],
    queryFn: async () => {
      const res = await fetch(`https://dummyjson.com/products/${productId}`);
      if (!res.ok) throw new Error('Gagal memuat');
      return res.json();
    },
  });

  const handleAddToCart = () => {
    if (product) {
      addToCart({
        id: product.id, title: product.title, price: product.price, thumbnail: product.thumbnail, stock: product.stock,
      });
      // Tampilkan Custom Modal alih-alih Alert bawaan HP
      setShowSuccessModal(true); 
    }
  };

  const handleShare = async () => {
    if (!product) return;
    try {
      await Share.share({
        message: `Lihat ${product.title} di KampusMarket! Cuma ${formatToRupiah(product.price)}.\n\n${product.description}`,
      });
    } catch (error) {
      console.error('Error sharing', error);
    }
  };

  if (isLoading) {
    return (
      <View style={[styles.centerContainer, { backgroundColor: theme.bg }]}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  if (isError || !product) {
    return (
      <View style={[styles.centerContainer, { backgroundColor: theme.bg }]}>
        <Text style={{ color: '#EF4444' }}>Gagal memuat informasi produk.</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={[styles.carouselContainer, { backgroundColor: theme.card }]}>
          <ScrollView 
            horizontal 
            pagingEnabled 
            showsHorizontalScrollIndicator={false}
            onScroll={(e) => {
              const slide = Math.round(e.nativeEvent.contentOffset.x / width);
              if (slide !== activeSlide) setActiveSlide(slide);
            }}
            scrollEventThrottle={16}
          >
            {product.images.map((img: string, index: number) => (
              <Image key={index} source={{ uri: img }} style={styles.image} resizeMode="contain" />
            ))}
          </ScrollView>
          
          {/* Dot Indicator */}
          <View style={styles.dotContainer}>
            {product.images.map((_: any, index: number) => (
              <View 
                key={index} 
                style={[
                  styles.dot, 
                  activeSlide === index ? styles.activeDot : styles.inactiveDot
                ]} 
              />
            ))}
          </View>
          <TouchableOpacity 
            style={styles.shareBtn} 
            onPress={handleShare}
          >
            <Ionicons name="share-social-outline" size={26} color="#6B7280" />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.favoriteBtn} 
            onPress={() => toggleWishlist({ id: product.id, title: product.title, price: product.price, thumbnail: product.thumbnail, category: product.category })}
          >
            <Ionicons name={isInWishlist(product.id) ? 'heart' : 'heart-outline'} size={28} color={isInWishlist(product.id) ? '#EF4444' : '#6B7280'} />
          </TouchableOpacity>
        </View>

        <View style={styles.infoContainer}>
          <View style={styles.headerRow}>
            <Text style={styles.category}>{product.category}</Text>
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={16} color="#FBBF24" />
              <Text style={[styles.ratingText, { color: theme.text }]}>{product.rating} / 5</Text>
            </View>
          </View>
          
          <Text style={[styles.title, { color: theme.text }]}>{product.title}</Text>
          
          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          <Text style={[styles.sectionTitle, { color: theme.text }]}>Deskripsi Produk</Text>
          <Text style={[styles.description, { color: theme.textMuted }]}>{product.description}</Text>
          
          <View style={styles.stockContainer}>
            <Ionicons name="cube-outline" size={20} color="#10B981" />
            <Text style={[styles.stockText, { color: theme.text }]}>Sisa stok: {product.stock} unit</Text>
          </View>
        </View>
      </ScrollView>

      {/* DESAIN BARU: PREMIUM BOTTOM BAR */}
      <View style={[styles.bottomBar, { 
        backgroundColor: theme.bottomBarBg, 
        borderTopColor: theme.border,
        paddingBottom: Math.max(insets.bottom, 12) 
      }]}>
        <View style={styles.priceSection}>
          <Text style={[styles.priceLabel, { color: theme.textMuted }]}>Harga</Text>
          <Text style={[styles.priceValue, { color: theme.primary }]}>{formatToRupiah(product.price)}</Text>
        </View>
        
        <TouchableOpacity style={styles.premiumBtn} onPress={handleAddToCart} activeOpacity={0.8}>
          <Ionicons name="cart" size={20} color="#FFFFFF" style={styles.btnIcon} />
          <Text style={styles.premiumBtnText}>+ Keranjang</Text>
        </TouchableOpacity>
      </View>

      {/* POPUP KUSTOM KITA */}
      <CustomModal
        visible={showSuccessModal}
        title="Berhasil!"
        message={`${product?.title} telah ditambahkan ke keranjang belanja Anda.`}
        iconName="cart"
        iconColor="#2563EB" // Biru khas tombol keranjang
        primaryBtnText="Lihat Keranjang"
        onPrimaryPress={() => {
          setShowSuccessModal(false);
          navigation.navigate('Cart' as any);
        }}
        secondaryBtnText="Lanjut Belanja"
        onSecondaryPress={() => setShowSuccessModal(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  scrollContent: { paddingBottom: 100 },
  carouselContainer: { position: 'relative' },
  image: { width: width, height: 300 },
  dotContainer: { 
    position: 'absolute', bottom: 12, width: '100%', 
    flexDirection: 'row', justifyContent: 'center', alignItems: 'center' 
  },
  dot: { width: 8, height: 8, borderRadius: 4, marginHorizontal: 4 },
  activeDot: { backgroundColor: '#2563EB', width: 24 }, // Titik aktif memanjang
  inactiveDot: { backgroundColor: '#D1D5DB' },
  favoriteBtn: {
    position: 'absolute', top: 16, right: 16, width: 44, height: 44, justifyContent: 'center', alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 24,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4, elevation: 5,
  },
  shareBtn: {
    position: 'absolute', top: 16, right: 68, width: 44, height: 44, justifyContent: 'center', alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 24,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4, elevation: 5,
  },
  infoContainer: { padding: 20 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  category: { fontSize: 12, color: '#2563EB', textTransform: 'uppercase', fontWeight: 'bold', backgroundColor: '#EFF6FF', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  ratingContainer: { flexDirection: 'row', alignItems: 'center' },
  ratingText: { marginLeft: 4, fontSize: 14, fontWeight: 'bold' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  divider: { height: 1, marginVertical: 16 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
  description: { fontSize: 14, lineHeight: 22, marginBottom: 16 },
  stockContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  stockText: { marginLeft: 8, fontSize: 14 },
  
  // STYLE BARU UNTUK BOTTOM BAR
  bottomBar: {
    position: 'absolute', bottom: 0, width: '100%',
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingTop: 16,
    borderTopWidth: 1, elevation: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.05, shadowRadius: 8,
  },
  priceSection: { flex: 1 },
  priceLabel: { fontSize: 12, fontWeight: '600', marginBottom: 2 },
  priceValue: { fontSize: 20, fontWeight: '900' },
  premiumBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#2563EB', paddingVertical: 14, paddingHorizontal: 24,
    borderRadius: 30, // Membuatnya berbentuk pill (bulat di ujung)
    shadowColor: '#2563EB', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5,
  },
  btnIcon: { marginRight: 8 },
  premiumBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});