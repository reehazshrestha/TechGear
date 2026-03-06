import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import { products as allProducts } from '@/lib/data';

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

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cart: { items: [] },
      isLoading: false,
      isOpen: false,

      fetchCart: async () => {
        // Cart is already loaded from localStorage via persist
      },

      addToCart: async (productId: string, quantity = 1) => {
        const product = allProducts.find((p) => p.id === productId);
        if (!product) return;

        const { cart } = get();
        const existing = cart.items.find((i) => i.product.id === productId);

        if (existing) {
          set({
            cart: {
              items: cart.items.map((i) =>
                i.product.id === productId
                  ? { ...i, quantity: i.quantity + quantity }
                  : i
              ),
            },
            isOpen: true,
          });
        } else {
          set({
            cart: {
              items: [...cart.items, { id: uuidv4(), product, quantity }],
            },
            isOpen: true,
          });
        }
      },

      updateQuantity: async (itemId: string, quantity: number) => {
        const { cart } = get();
        if (quantity <= 0) {
          set({ cart: { items: cart.items.filter((i) => i.id !== itemId) } });
        } else {
          set({
            cart: {
              items: cart.items.map((i) =>
                i.id === itemId ? { ...i, quantity } : i
              ),
            },
          });
        }
      },

      removeItem: async (itemId: string) => {
        const { cart } = get();
        set({ cart: { items: cart.items.filter((i) => i.id !== itemId) } });
      },

      clearCart: async () => {
        set({ cart: { items: [] } });
      },

      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
    }),
    {
      name: 'techgear-cart',
    }
  )
);
