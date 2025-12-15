import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Product } from '@shared/types';
export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
}
interface CartState {
  items: CartItem[];
  addItem: (product: Product, size: string, quantity?: number) => void;
  removeItem: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;
}
export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product, size, quantity = 1) => {
        const existingItem = get().items.find(
          (item) => item.id === product.id && item.selectedSize === size
        );
        if (existingItem) {
          set((state) => ({
            items: state.items.map((item) =>
              item.id === product.id && item.selectedSize === size
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          }));
        } else {
          set((state) => ({
            items: [...state.items, { ...product, quantity, selectedSize: size }],
          }));
        }
      },
      removeItem: (productId, size) => {
        set((state) => ({
          items: state.items.filter(
            (item) => !(item.id === productId && item.selectedSize === size)
          ),
        }));
      },
      updateQuantity: (productId, size, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId, size);
        } else {
          set((state) => ({
            items: state.items.map((item) =>
              item.id === productId && item.selectedSize === size
                ? { ...item, quantity }
                : item
            ),
          }));
        }
      },
      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'dianero-cart-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);