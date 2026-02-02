import { create } from "zustand";
import type { CartItem } from "@/types/cart";
import type { Menu } from "@/types/menu";

interface CartState {
  cart: CartItem[];
  addToCart: (menu: Menu) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  cart: [],

  addToCart: (menu) =>
    set((state) => {
      const existing = state.cart.find((i) => i.id === menu.id);

      if (existing) {
        return {
          cart: state.cart.map((i) =>
            i.id === menu.id ? { ...i, qty: i.qty + 1 } : i,
          ),
        };
      }

      return {
        cart: [...state.cart, { ...menu, qty: 1 }],
      };
    }),

  removeFromCart: (id) =>
    set((state) => ({
      cart: state.cart.filter((i) => i.id !== id),
    })),

  clearCart: () => set({ cart: [] }),
}));
