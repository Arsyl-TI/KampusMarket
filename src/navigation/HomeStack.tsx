// src/navigation/HomeStack.tsx
import React from 'react';
import { TouchableOpacity } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { HomeStackParamList } from './types';
import CatalogScreen from '../screens/CatalogScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import WishlistScreen from '../screens/WishListScreen'; // <-- Import layar baru
import { useThemeStore } from '../store/useThemeStore';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function HomeStack() {
  const { isDarkMode } = useThemeStore();
  const headerBtnColor = isDarkMode ? '#F9FAFB' : '#111827';

  return (
    <Stack.Navigator
      screenOptions={{
        headerTitleAlign: 'center', headerTitleStyle: { fontWeight: 'bold' },
        headerStyle: { backgroundColor: isDarkMode ? '#1F2937' : '#FFFFFF' },
        headerTintColor: isDarkMode ? '#F9FAFB' : '#1E3A8A',
      }}
    >
      <Stack.Screen 
        name="Catalog" 
        component={CatalogScreen} 
        options={({ navigation }) => ({ 
          title: 'KampusMarket',
          // Menambahkan Tombol Hati di pojok kanan atas layar Katalog
          headerRight: () => (
            <TouchableOpacity onPress={() => navigation.navigate('Wishlist')} style={{ paddingRight: 8 }}>
              <Ionicons name="heart-outline" size={26} color={headerBtnColor} />
            </TouchableOpacity>
          )
        })} 
      />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} options={{ title: 'Detail Produk' }} />
      <Stack.Screen name="Wishlist" component={WishlistScreen} options={{ title: 'Barang Favorit' }} />
    </Stack.Navigator>
  );
}