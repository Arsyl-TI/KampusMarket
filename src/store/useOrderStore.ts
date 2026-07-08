// src/store/useOrderStore.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { zustandStorage } from './storage';
import { CartItem } from './useCartStore';

export interface Order {
  id: string;
  date: string;
  total: number;
  items: CartItem[];
  status: 'Diproses' | 'Dikirim' | 'Selesai';
}

interface OrderState {
  orders: Order[];
  addOrder: (order: Order) => void;
  clearHistory: () => void;
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set) => ({
      orders: [],
      addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
      clearHistory: () => set({ orders: [] }),
    }),
    {
      name: 'order-storage',
      storage: createJSONStorage(() => zustandStorage),
    }
  )
);
