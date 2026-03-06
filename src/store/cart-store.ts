import { create } from 'zustand';

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice: number | null;
  image: string;
  stock: number;
  rating: number;
  reviewCount: number;
  featured: boolean;
  specs: string | null;
  category: {
    id: string;
    name: string;
    slug: string;
  };
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
}

export interface Cart {
  id?: string;
  items: CartItem[];
}

interface CartState {
  cart: Cart;
  isLoading: boolean;
  isOpen: boolean;
  fetchCart: () => Promise<void>;
  addToCart: (productId: string, quantity?: number) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

export const useCartStore = create<CartState>((set, get) => ({
  cart: { items: [] },
  isLoading: false,
  isOpen: false,

  fetchCart: async () => {
    set({ isLoading: true });
    try {
      const response = await fetch('/api/cart');
      const data = await response.json();
      set({ cart: data, isLoading: false });
    } catch (error) {
      console.error('Error fetching cart:', error);
      set({ isLoading: false });
    }
  },

  addToCart: async (productId: string, quantity = 1) => {
    try {
      const response = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, quantity }),
      });
      const data = await response.json();
      set({ cart: data, isOpen: true });
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  },

  updateQuantity: async (itemId: string, quantity: number) => {
    try {
      const response = await fetch('/api/cart', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemId, quantity }),
      });
      const data = await response.json();
      set({ cart: data });
    } catch (error) {
      console.error('Error updating cart:', error);
    }
  },

  removeItem: async (itemId: string) => {
    try {
      const response = await fetch(`/api/cart?itemId=${itemId}`, {
        method: 'DELETE',
      });
      const data = await response.json();
      set({ cart: data });
    } catch (error) {
      console.error('Error removing from cart:', error);
    }
  },

  clearCart: async () => {
    try {
      const response = await fetch('/api/cart', {
        method: 'DELETE',
      });
      const data = await response.json();
      set({ cart: data });
    } catch (error) {
      console.error('Error clearing cart:', error);
    }
  },

  toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
}));
