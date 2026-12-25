'use client';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { Product, seedProducts } from './catalog';

type CartLine = { productId: string; size: string; quantity: number };
type Customer = { name: string; email: string; address: string };
type Order = { id: string; items: CartLine[]; customer: Customer; total: number; createdAt: string };
type StoreState = {
  products: Product[]; cart: CartLine[]; buyNowItem: CartLine | null; orders: Order[];
  addToCart: (productId: string, size: string) => void;
  setQuantity: (productId: string, size: string, quantity: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  setBuyNowItem: (item: CartLine | null) => void;
  addProduct: (product: Product) => void;
  updateProduct: (productId: string, patch: Partial<Product>) => void;
  hideProduct: (productId: string) => void;
  deleteProduct: (productId: string) => void;
  completeOrder: (customer: Customer, mode?: 'cart' | 'buyNow') => string;
  resetDemo: () => void;
};
const keyOf = (productId: string, size: string) => productId + '::' + size;
const getTotal = (items: CartLine[], products: Product[]) =>
  items.reduce((sum, line) => sum + (products.find((p) => p.id === line.productId)?.price ?? 0) * line.quantity, 0);

export const useStore = create<StoreState>()(persist((set, get) => ({
  products: seedProducts, cart: [], buyNowItem: null, orders: [],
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
    cart: state.cart.filter((line) => !(line.productId === productId && line.size === size))
  })),
  setBuyNowItem: (item) => set((state) => {
    if (!item) return { buyNowItem: null };
    const product = state.products.find((p) => p.id === item.productId);
    if (!product || product.hidden || item.quantity < 1 || item.quantity > product.stock) return { buyNowItem: null };
    return { buyNowItem: { ...item } };
  }),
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
      buyNowItem: unavailable && state.buyNowItem?.productId === productId ? null : state.buyNowItem
    };
  }),
  hideProduct: (productId) => set((state) => ({
    products: state.products.map((p) => p.id === productId ? { ...p, hidden: true } : p),
    cart: state.cart.filter((line) => line.productId !== productId),
    buyNowItem: state.buyNowItem?.productId === productId ? null : state.buyNowItem
  })),
  deleteProduct: (productId) => set((state) => ({
    products: state.products.filter((p) => p.id !== productId),
    cart: state.cart.filter((line) => line.productId !== productId),
    buyNowItem: state.buyNowItem?.productId === productId ? null : state.buyNowItem
  })),
  completeOrder: (customer, mode = 'cart') => {
    const state = get();
    const items = mode === 'buyNow'
      ? (state.buyNowItem ? [{ ...state.buyNowItem }] : [])
      : state.cart.map((line) => ({ ...line }));
    if (!items.length) return '';
    const soldByProduct = items.reduce((totals, line) => {
      totals.set(line.productId, (totals.get(line.productId) ?? 0) + line.quantity);
      return totals;
    }, new Map<string, number>());
    if (items.some((line) => {
      const product = state.products.find((p) => p.id === line.productId);
      return !product || product.hidden || (soldByProduct.get(line.productId) ?? 0) > product.stock;
    })) return '';
    const id = 'TWI-' + Math.random().toString(36).slice(2, 7).toUpperCase() + '-' + Date.now().toString().slice(-4);
    const order: Order = { id, items, customer, total: getTotal(items, state.products), createdAt: new Date().toISOString() };
    set((current) => {
      const updatedProducts = current.products.map((product) => {
        const sold = soldByProduct.get(product.id) ?? 0;
        return sold ? { ...product, stock: Math.max(0, product.stock - sold) } : product;
      });
      const remaining = new Map<string, number>(updatedProducts.map((product) => [product.id, product.stock] as [string, number]));
      const retainedCart = mode === 'cart' ? [] : current.cart.flatMap((line) => {
        const available = remaining.get(line.productId) ?? 0;
        const quantity = Math.min(line.quantity, available);
        remaining.set(line.productId, Math.max(0, available - quantity));
        return quantity > 0 ? [{ ...line, quantity }] : [];
      });
      return {
        orders: [order, ...current.orders],
        products: updatedProducts,
        cart: retainedCart,
        buyNowItem: null
      };
    });
    return id;
  },
  resetDemo: () => set({ products: seedProducts, cart: [], buyNowItem: null, orders: [] })
}), {
  name: 'thriftwithizzy-demo-v1',
  version: 4,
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
    return { ...persisted, products: [...refreshedSeeds, ...customProducts], buyNowItem: null, directCheckoutKey: undefined };
  }
}));
export const cartKey = keyOf;
export const cartCount = (cart: CartLine[]) => cart.reduce((sum, line) => sum + line.quantity, 0);
