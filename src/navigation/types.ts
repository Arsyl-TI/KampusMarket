// src/navigation/types.ts
import { NavigatorScreenParams } from '@react-navigation/native';

// Parameter untuk Stack Halaman Utama (Katalog -> Detail)
export type HomeStackParamList = {
  Catalog: undefined;
  ProductDetail: { productId: number };
  Wishlist: undefined; // <-- Tambahkan ini
};

// Parameter untuk Bottom Tab Navigator
export type MainTabParamList = {
  HomeStack: NavigatorScreenParams<HomeStackParamList>;
  Cart: undefined;
  Profile: undefined;
};

// Parameter untuk Root Navigator Utama
export type RootStackParamList = {
  Onboarding: undefined;
  Login: undefined;
  MainApp: NavigatorScreenParams<MainTabParamList>;
  OrderHistory: undefined;
};

