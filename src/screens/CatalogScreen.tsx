// src/screens/CatalogScreen.tsx
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TextInput, TouchableOpacity, Platform, RefreshControl, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useQuery, useInfiniteQuery } from '@tanstack/react-query';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HomeStackParamList } from '../navigation/types';
import ProductCard from '../components/ProductCard';
import { useDebounce } from '../hooks/useDebounce';
import { useThemeStore } from '../store/useThemeStore';
import SkeletonCard from '../components/SkeletonCard';

type Props = NativeStackScreenProps<HomeStackParamList, 'Catalog'>;

export default function CatalogScreen({ navigation }: Props) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortOption, setSortOption] = useState({ sortBy: '', order: '' });
  const debouncedSearch = useDebounce(searchQuery, 500);
  const { isDarkMode } = useThemeStore();

  const theme = {
    bg: isDarkMode ? '#111827' : '#F9FAFB', header: isDarkMode ? '#1F2937' : '#FFFFFF',
    text: isDarkMode ? '#F9FAFB' : '#111827', textMuted: isDarkMode ? '#9CA3AF' : '#6B7280',
    searchBg: isDarkMode ? '#374151' : '#F3F4F6', searchBorder: isDarkMode ? '#4B5563' : '#E5E7EB',
    pillBg: isDarkMode ? '#374151' : '#F3F4F6',
  };

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const res = await fetch('https://dummyjson.com/products/categories');
      const data = await res.json();
      return [{ slug: 'All', name: 'Semua Kategori' }, ...data];
    },
  });

  // Reset kategori jika user mengetik pencarian
  useEffect(() => {
    if (searchQuery.length > 0 && selectedCategory !== 'All') {
      setSelectedCategory('All');
    }
  }, [searchQuery]);

  const { 
    data: productsData, 
    isLoading, 
    isError, 
    refetch,
    fetchNextPage, 
    hasNextPage, 
    isFetchingNextPage,
    isRefetching // Untuk indikator Pull-to-Refresh
  } = useInfiniteQuery({
    queryKey: ['products', debouncedSearch, selectedCategory, sortOption],
    initialPageParam: 0,
    queryFn: async ({ pageParam = 0 }) => {
      let url = `https://dummyjson.com/products?limit=20&skip=${pageParam}`;
      if (debouncedSearch) url = `https://dummyjson.com/products/search?q=${debouncedSearch}&limit=20&skip=${pageParam}`;
      else if (selectedCategory !== 'All') url = `https://dummyjson.com/products/category/${selectedCategory}?limit=20&skip=${pageParam}`;
      
      // Tambahkan sort jika ada
      if (sortOption.sortBy) {
        url += `&sortBy=${sortOption.sortBy}&order=${sortOption.order}`;
      }
      
      const res = await fetch(url);
      if (!res.ok) throw new Error('Gagal');
      return res.json();
    },
    getNextPageParam: (lastPage, allPages) => {
      const nextSkip = lastPage.skip + lastPage.limit;
      return nextSkip < lastPage.total ? nextSkip : undefined;
    },
  });

  // Menggabungkan semua halaman (pages) menjadi satu array produk tunggal
  const products = productsData?.pages.flatMap((page) => page.products) || [];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]} edges={['top']}>
      {/* ... (Kode Header dan Filter Kategori tetap sama) ... */}
      <View style={[styles.header, { backgroundColor: theme.header }]}>
        <View style={[styles.searchContainer, { backgroundColor: theme.searchBg, borderColor: theme.searchBorder }]}>
          <Ionicons name="search" size={20} color={theme.textMuted} style={styles.searchIcon} />
          <TextInput
            style={[styles.searchInput, { color: theme.text }]} placeholder="Cari barang bekas..."
            value={searchQuery} onChangeText={setSearchQuery} placeholderTextColor={theme.textMuted}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}><Ionicons name="close-circle" size={20} color={theme.textMuted} /></TouchableOpacity>
          )}
        </View>
      </View>

      <View style={[styles.categoryContainer, { backgroundColor: theme.header }]}>
        <FlatList
          horizontal showsHorizontalScrollIndicator={false} data={categories || []}
          keyExtractor={(item) => item.slug} contentContainerStyle={{ paddingHorizontal: 16 }}
          renderItem={({ item }) => {
            const isActive = selectedCategory === item.slug;
            return (
              <TouchableOpacity
                style={[styles.categoryBadge, { backgroundColor: isActive ? '#3B82F6' : theme.pillBg }]}
                onPress={() => { setSelectedCategory(item.slug); setSearchQuery(''); }}
              >
                <Text style={[styles.categoryText, { color: isActive ? '#FFFFFF' : theme.text }]}>{item.name}</Text>
              </TouchableOpacity>
            );
          }}
        />
        
        {/* Chips untuk Sorting */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, marginTop: 12 }}>
          {[
            { label: 'Terbaru', value: { sortBy: '', order: '' } },
            { label: 'Termurah', value: { sortBy: 'price', order: 'asc' } },
            { label: 'Termahal', value: { sortBy: 'price', order: 'desc' } },
            { label: 'Rating Tertinggi', value: { sortBy: 'rating', order: 'desc' } }
          ].map((sortItem, index) => {
            const isActive = sortOption.sortBy === sortItem.value.sortBy && sortOption.order === sortItem.value.order;
            return (
              <TouchableOpacity
                key={index}
                style={[styles.sortBadge, { borderColor: isActive ? '#3B82F6' : theme.searchBorder, backgroundColor: isActive ? 'rgba(59, 130, 246, 0.1)' : 'transparent' }]}
                onPress={() => setSortOption(sortItem.value)}
              >
                <Ionicons name="swap-vertical" size={14} color={isActive ? '#3B82F6' : theme.textMuted} style={{ marginRight: 4 }} />
                <Text style={[styles.sortText, { color: isActive ? '#3B82F6' : theme.textMuted }]}>{sortItem.label}</Text>
              </TouchableOpacity>
            )
          })}
        </ScrollView>
      </View>

      {/* Konten Utama */}
      {isLoading ? (
          // Menggunakan FlatList palsu untuk merender 6 Skeleton Card sekaligus
          <FlatList
            data={['skeleton_1', 'skeleton_2', 'skeleton_3', 'skeleton_4', 'skeleton_5', 'skeleton_6']} // Array dummy dengan id unik string
            keyExtractor={(item) => item}
            numColumns={2}
            contentContainerStyle={styles.productList}
            columnWrapperStyle={styles.columnWrapper}
            renderItem={() => <SkeletonCard />}
            scrollEnabled={false}
          />
      ) : isError ? (
        <View style={styles.centerContent}>
          <Text style={styles.errorText}>Gagal terhubung ke server.</Text>
          <TouchableOpacity style={styles.retryBtn} onPress={() => refetch()}><Text style={styles.retryText}>Coba Lagi</Text></TouchableOpacity>
        </View>
      ) : products.length === 0 ? (
        <View style={styles.centerContent}><Text style={[styles.emptyText, { color: theme.textMuted }]}>Barang tidak ditemukan.</Text></View>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.productList}
          columnWrapperStyle={styles.columnWrapper}
          
          // FITUR 1: Pull to Refresh
          refreshControl={
            <RefreshControl refreshing={isRefetching && !isFetchingNextPage} onRefresh={refetch} colors={['#3B82F6']} />
          }
          
          // FITUR 2: Infinite Scrolling
          onEndReached={() => { if (hasNextPage) fetchNextPage(); }}
          onEndReachedThreshold={0.5} // Trigger saat scroll tersisa 50% sebelum mencapai ujung
          ListFooterComponent={isFetchingNextPage ? <ActivityIndicator size="small" color="#3B82F6" style={{ marginVertical: 16 }} /> : null}
          
          renderItem={({ item }) => (
            <ProductCard {...item} onPress={() => navigation.navigate('ProductDetail', { productId: item.id })} />
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 16, paddingTop: Platform.OS === 'android' ? 16 : 0 },
  searchContainer: { flexDirection: 'row', alignItems: 'center', borderRadius: 8, paddingHorizontal: 12, borderWidth: 1 },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, height: 44, fontSize: 14 },
  categoryContainer: { paddingBottom: 12 },
  categoryBadge: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginRight: 8 },
  categoryText: { fontSize: 12, fontWeight: '600', textTransform: 'capitalize' },
  sortBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, borderWidth: 1, marginRight: 8 },
  sortText: { fontSize: 12, fontWeight: '500' },
  productList: { padding: 10, paddingBottom: 20 },
  columnWrapper: { justifyContent: 'space-between' },
  centerContent: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  errorText: { marginTop: 12, color: '#EF4444', textAlign: 'center' },
  emptyText: { marginTop: 12, fontSize: 16 },
  retryBtn: { marginTop: 16, paddingVertical: 8, paddingHorizontal: 20, backgroundColor: '#EF4444', borderRadius: 8 },
  retryText: { color: '#FFFFFF', fontWeight: 'bold' },
});