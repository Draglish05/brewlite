import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type CartItem = {
  key: string;
  productId: number;
  name: string;
  size: string;
  toppings: string[];
  // Ghi chú cho quầy, ví dụ "ít đá"; chuỗi rỗng là không có
  note: string;
  unitPrice: number;
  qty: number;
};

type CartState = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'key' | 'qty'>) => void;
  setQty: (key: string, qty: number) => void;
  removeItem: (key: string) => void;
  clear: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      addItem: (item) =>
        set((state) => {
          const toppings = [...item.toppings].sort().join(',');
          // Cùng món, size, topping nhưng khác ghi chú thì tách thành dòng riêng
          const key = `${item.productId}-${item.size}-${toppings}-${item.note}`;
          const existing = state.items.find((i) => i.key === key);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.key === key ? { ...i, qty: i.qty + 1 } : i,
              ),
            };
          }
          return { items: [...state.items, { ...item, key, qty: 1 }] };
        }),

      setQty: (key, qty) =>
        set((state) => ({
          items: state.items.map((i) => (i.key === key ? { ...i, qty } : i)),
        })),

      removeItem: (key) =>
        set((state) => ({ items: state.items.filter((i) => i.key !== key) })),

      clear: () => set({ items: [] }),
    }),
    { name: 'brewlite-cart' },
  ),
);
