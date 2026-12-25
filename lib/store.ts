'use client';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { Product, seedProducts } from './catalog';

type CartLine = { productId: string; size: string; quantity: number };
type Customer = { name: string; email: string; address: string };
type Order = { id: string; items: CartLine[]; customer: Customer; total: number; createdAt: string };
type StoreState = {
  products: Product[]; cart: CartLine[]; directCheckoutKey: string | null; orders: Order[];
  addToCart: (productId: string, size: string) => void;
  setQuantity: (productId: string, size: string, quantity: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  setDirectCheckout: (key: string | null) => void;
  addProduct: (product: Product) => void;
  updateProduct: (productId: string, patch: Partial<Product>) => void;
  hideProduct: (productId: string) => void;
  deleteProduct: (productId: string) => void;
  completeOrder: (customer: Customer) => string;
  resetDemo: () => void;
};
const keyOf = (productId: string, size: string) => productId + '::' + size;
const getTotal = (items: CartLine[], products: Product[]) =>
  items.reduce((sum, line) => sum + (products.find((p) => p.id === line.productId)?.price ?? 0) * line.quantity, 0);

export const useStore = create<StoreState>()(persist((set, get) => ({
  products: seedProducts, cart: [], directCheckoutKey: null, orders: [],
  addToCart: (productId, size) => set((state) => {
    const product = state.products.find((p) => p.id === productId);
    if (!product || product.hidden || product.stock < 1) return state;
    const existing = state.cart.find((line) => line.productId === productId && line.size === size);
    if (existing) {
      if (existing.quantity >= product.stock) return state;
      return { cart: state.cart.map((line) => line === existing ? { ...line, quantity: line.quantity + 1 } : line) };
    }
    return { cart: [...state.cart, { productId, size, quantity: 1 }] };
  }),
  setQuantity: (productId, size, quantity) => set((state) => {
    const product = state.products.find((p) => p.id === productId);
    if (quantity < 1 || !product || product.hidden || product.stock < 1) return { cart: state.cart.filter((line) => !(line.productId === productId && line.size === size)) };
    return { cart: state.cart.map((line) => line.productId === productId && line.size === size ? { ...line, quantity: Math.min(quantity, product.stock) } : line) };
  }),
  removeFromCart: (productId, size) => set((state) => ({
    cart: state.cart.filter((line) => !(line.productId === productId && line.size === size)),
    directCheckoutKey: state.directCheckoutKey === keyOf(productId, size) ? null : state.directCheckoutKey
  })),
  setDirectCheckout: (key) => set({ directCheckoutKey: key }),
  addProduct: (product) => set((state) => ({ products: [{ ...product, hidden: false }, ...state.products] })),
  updateProduct: (productId, patch) => set((state) => {
    const products = state.products.map((p) => p.id === productId ? { ...p, ...patch } : p);
    const updated = products.find((p) => p.id === productId);
    if (!updated) return { products };
    const unavailable = updated.hidden || updated.stock < 1;
    return {
      products,
      cart: unavailable ? state.cart.filter((line) => line.productId !== productId) :
        state.cart.map((line) => line.productId === productId ? { ...line, quantity: Math.min(line.quantity, updated.stock) } : line).filter((line) => line.quantity > 0),
      directCheckoutKey: unavailable && state.directCheckoutKey?.startsWith(productId + '::') ? null : state.directCheckoutKey
    };
  }),
  hideProduct: (productId) => set((state) => ({
    products: state.products.map((p) => p.id === productId ? { ...p, hidden: true } : p),
    cart: state.cart.filter((line) => line.productId !== productId),
    directCheckoutKey: state.directCheckoutKey?.startsWith(productId + '::') ? null : state.directCheckoutKey
  })),
  deleteProduct: (productId) => set((state) => ({
    products: state.products.filter((p) => p.id !== productId),
    cart: state.cart.filter((line) => line.productId !== productId),
    directCheckoutKey: state.directCheckoutKey?.startsWith(productId + '::') ? null : state.directCheckoutKey
  })),
  completeOrder: (customer) => {
    const state = get();
    const items = state.directCheckoutKey ? state.cart.filter((line) => keyOf(line.productId, line.size) === state.directCheckoutKey) : state.cart;
    if (!items.length || items.some((line) => {
      const product = state.products.find((p) => p.id === line.productId);
      return !product || product.hidden || product.stock < line.quantity;
    })) return '';
    const id = 'TWI-' + Math.random().toString(36).slice(2, 7).toUpperCase() + '-' + Date.now().toString().slice(-4);
    const order: Order = { id, items: items.map((line) => ({ ...line })), customer, total: getTotal(items, state.products), createdAt: new Date().toISOString() };
    set((current) => ({
      orders: [order, ...current.orders],
      products: current.products.map((product) => {
        const sold = items.filter((line) => line.productId === product.id).reduce((sum, line) => sum + line.quantity, 0);
        return sold ? { ...product, stock: Math.max(0, product.stock - sold) } : product;
      }),
      cart: current.directCheckoutKey ? current.cart.filter((line) => keyOf(line.productId, line.size) !== current.directCheckoutKey) : [],
      directCheckoutKey: null
    }));
    return id;
  },
  resetDemo: () => set({ products: seedProducts, cart: [], directCheckoutKey: null, orders: [] })
}), {
  name: 'thriftwithizzy-demo-v1',
  version: 3,
  storage: createJSONStorage(() => localStorage),
  migrate: (persisted: any) => {
    const previous = (persisted?.products ?? []) as Product[];
    const refreshedSeeds = seedProducts.map((seed) => {
      const old = previous.find((p) => p.id === seed.id);
      return { ...seed, stock: old?.stock ?? seed.stock, hidden: Boolean(old?.hidden) };
    });
    const customProducts = previous.filter((p) => !seedProducts.some((seed) => seed.id === p.id)).map((p: any) => ({
      ...p, sideImage: p.sideImage || p.rackImage || p.frontImage || p.spotlightImage || '',
      frontImage: p.frontImage || p.spotlightImage || p.sideImage || p.rackImage || '', hidden: Boolean(p.hidden)
    }));
    return { ...persisted, products: [...refreshedSeeds, ...customProducts] };
  }
}));
export const cartKey = keyOf;
export const cartCount = (cart: CartLine[]) => cart.reduce((sum, line) => sum + line.quantity, 0);
