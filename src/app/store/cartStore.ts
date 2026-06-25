import { create } from "zustand";

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  quantity?: number;
}

interface CartState {
  items: CartItem[];
  loyaltyPoints: number;
  usedPoints: number;
  lastAddedItem: CartItem | null;
  isAnimating: boolean;

  addItem: (item: CartItem) => void;
  removeItem: (id: number) => void;
  updateItemQuantity: (id: number, quantity: number) => void;
  hydrateCart: (items: CartItem[]) => void;
  setLoyaltyPoints: (points: number) => void;
  applyPoints: (pointsToUse: number) => void;
  clearUsedPoints: () => void;
  getCartTotal: () => number;
  getPointsEarned: () => number;
  getPointsValue: (points: number) => number;
  triggerAnimation: (item: CartItem) => void;
  clearAnimation: () => void;
}

function persistCart(items: CartItem[]) {
  if (typeof window !== "undefined") {
    localStorage.setItem("lumiere_cart", JSON.stringify(items));
  }
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  loyaltyPoints: 250,
  usedPoints: 0,
  lastAddedItem: null,
  isAnimating: false,

  addItem: (item) =>
    set((state) => {
      const existingItem = state.items.find((i) => i.id === item.id);
      let newItems: CartItem[];
      if (existingItem) {
        newItems = state.items.map((i) =>
          i.id === item.id ? { ...i, quantity: (i.quantity || 1) + 1 } : i
        );
      } else {
        newItems = [...state.items, { ...item, quantity: 1 }];
      }
      persistCart(newItems);
      return { items: newItems, lastAddedItem: item, isAnimating: true };
    }),

  removeItem: (id) => set((state) => {
    const newItems = state.items.filter((item) => item.id !== id);
    persistCart(newItems);
    return { items: newItems };
  }),

  updateItemQuantity: (id, quantity) =>
    set((state) => {
      const newItems = state.items.map((item) => (item.id === id ? { ...item, quantity } : item));
      persistCart(newItems);
      return { items: newItems };
    }),

  hydrateCart: (items) => set({ items }),

  setLoyaltyPoints: (points) => set({ loyaltyPoints: points }),

  applyPoints: (pointsToUse) => {
    const { loyaltyPoints } = get();
    const cartTotal = get().getCartTotal();
    const maxAllowedPoints = Math.floor(cartTotal / 0.5);
    const validPoints = Math.min(pointsToUse, loyaltyPoints, maxAllowedPoints);
    set({ usedPoints: validPoints });
  },

  clearUsedPoints: () => set({ usedPoints: 0 }),

  getCartTotal: () =>
    get().items.reduce((total, item) => total + item.price * (item.quantity || 1), 0),

  getPointsEarned: () => {
    const finalTotal = get().getCartTotal() - get().getPointsValue(get().usedPoints);
    return Math.max(0, Math.floor(finalTotal / 20));
  },

  getPointsValue: (points: number) => points * 0.5,

  triggerAnimation: (item) => set({ lastAddedItem: item, isAnimating: true }),
  clearAnimation: () => set({ isAnimating: false }),
}));
