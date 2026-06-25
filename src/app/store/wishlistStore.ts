import { create } from 'zustand'

export interface WishlistItem {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
}

interface WishlistState {
  items: WishlistItem[];
  hydrated: boolean;
  count: number;
  hydrate: () => void;
  addItem: (item: WishlistItem) => void;
  removeItem: (id: number) => void;
  isInWishlist: (id: number) => boolean;
}

export const useWishlistStore = create<WishlistState>((set, get) => ({
  items: [],
  hydrated: false,
  count: 0,

  hydrate: () => {
    if (typeof window !== 'undefined' && !get().hydrated) {
      const saved = localStorage.getItem('wishlistItems');
      const items = saved ? JSON.parse(saved) : [];
      set({ items, hydrated: true, count: items.length });
    }
  },

  addItem: (item) => set((state) => {
    if (state.items.find(i => i.id === item.id)) return state;
    const items = [...state.items, item];
    if (typeof window !== 'undefined') localStorage.setItem('wishlistItems', JSON.stringify(items));
    return { items, count: items.length };
  }),

  removeItem: (id) => set((state) => {
    const items = state.items.filter(i => i.id !== id);
    if (typeof window !== 'undefined') localStorage.setItem('wishlistItems', JSON.stringify(items));
    return { items, count: items.length };
  }),

  isInWishlist: (id) => get().items.some(i => i.id === id),
}))