// src/navigation/TabNavigator.tsx
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from './types';
import HomeStack from './HomeStack';
import CartScreen from '../screens/CartScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeStore } from '../store/useThemeStore'; // <-- 1. Import Theme Store
import { useCartStore } from '../store/useCartStore';

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function TabNavigator() {
  const insets = useSafeAreaInsets();
  const { isDarkMode } = useThemeStore(); // <-- 2. Ambil status tema
  const { getTotalItems } = useCartStore();
  const totalItems = getTotalItems();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        // 3. Konfigurasi Header untuk layar tab (Cart & Profile)
        headerStyle: {
          backgroundColor: isDarkMode ? '#1F2937' : '#FFFFFF',
          borderBottomColor: isDarkMode ? '#374151' : '#E5E7EB',
          borderBottomWidth: 1,
          elevation: 0, // Hilangkan shadow bawaan Android
          shadowOpacity: 0, // Hilangkan shadow bawaan iOS
        },
        headerTintColor: isDarkMode ? '#F9FAFB' : '#111827', // Warna teks Header

        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'storefront';
          if (route.name === 'HomeStack') iconName = focused ? 'storefront' : 'storefront-outline';
          else if (route.name === 'Cart') iconName = focused ? 'cart' : 'cart-outline';
          else if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: isDarkMode ? '#60A5FA' : '#2563EB', // Biru lebih terang di dark mode
        tabBarInactiveTintColor: isDarkMode ? '#9CA3AF' : '#9CA3AF',
        
        // 4. Konfigurasi latar belakang Tab Bar bawah
        tabBarStyle: { 
          backgroundColor: isDarkMode ? '#1F2937' : '#FFFFFF',
          borderTopColor: isDarkMode ? '#374151' : '#E5E7EB',
          height: 60 + insets.bottom, 
          paddingBottom: Math.max(insets.bottom, 8), 
        },
      })}
    >
      <Tab.Screen name="HomeStack" component={HomeStack} options={{ tabBarLabel: 'Katalog' }} />
      <Tab.Screen 
        name="Cart" 
        component={CartScreen} 
        options={{ 
          tabBarLabel: 'Keranjang', 
          headerShown: true, 
          title: 'Keranjang Belanja',
          tabBarBadge: totalItems > 0 ? totalItems : undefined,
          tabBarBadgeStyle: { backgroundColor: '#EF4444', color: '#FFFFFF', fontSize: 10, minWidth: 16, minHeight: 16, lineHeight: 16 }
        }} 
      />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarLabel: 'Profil', headerShown: true, title: 'Profil Saya' }} />
    </Tab.Navigator>
  );
}