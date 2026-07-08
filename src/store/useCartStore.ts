// src/store/useCartStore.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { zustandStorage } from './storage';

// Representasi produk dari DummyJSON yang dibutuhkan di keranjang
export interface CartItem {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  quantity: number;
  stock: number;
}

interface CartState {
  cartItems: CartItem[];
  addToCart: (product: Omit<CartItem, 'quantity'>) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, amount: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
  cartItems: [],

  addToCart: (product) => {
    const { cartItems } = get();
    const existingItem = cartItems.find((item) => item.id === product.id);

    if (existingItem) {
      // Jika produk sudah ada dan stok masih mencukupi
      if (existingItem.quantity < product.stock) {
        set({
          cartItems: cartItems.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        });
      }
    } else {
      // Jika produk baru pertama kali dimasukkan ke keranjang
      set({ cartItems: [...cartItems, { ...product, quantity: 1 }] });
    }
  },

  removeFromCart: (productId) => {
    set({
      cartItems: get().cartItems.filter((item) => item.id !== productId),
    });
  },

  updateQuantity: (productId, amount) => {
    const { cartItems } = get();
    set({
      cartItems: cartItems
        .map((item) => {
          if (item.id === productId) {
            const newQuantity = item.quantity + amount;
            // Validasi agar tidak melebihi stok dan tidak kurang dari 1
            if (newQuantity > item.stock || newQuantity < 1) return item;
            return { ...item, quantity: newQuantity };
          }
          return item;
        }),
    });
  },

  clearCart: () => set({ cartItems: [] }),

  getTotalPrice: () => {
    return get().cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  },

  getTotalItems: () => {
    return get().cartItems.reduce((sum, item) => sum + item.quantity, 0);
  },
  }),
  {
    name: 'cart-storage',
    storage: createJSONStorage(() => zustandStorage),
  }
));