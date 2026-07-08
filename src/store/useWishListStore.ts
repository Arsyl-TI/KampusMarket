// src/store/useWishlistStore.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { zustandStorage } from './storage';

export interface ProductSummary {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  category: string;
}

interface WishlistState {
  wishlist: ProductSummary[];
  toggleWishlist: (product: ProductSummary) => void;
  isInWishlist: (id: number) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
  wishlist: [],
  toggleWishlist: (product) => {
    const { wishlist } = get();
    // Cek apakah produk sudah ada di wishlist
    const exists = wishlist.some((item) => item.id === product.id);
    if (exists) {
      // Jika ada, hapus dari wishlist
      set({ wishlist: wishlist.filter((item) => item.id !== product.id) });
    } else {
      // Jika belum, tambahkan ke wishlist
      set({ wishlist: [...wishlist, product] });
    }
  },
    isInWishlist: (id) => get().wishlist.some((item) => item.id === id),
  }),
  {
    name: 'wishlist-storage',
    storage: createJSONStorage(() => zustandStorage),
  }
));