"use client";

// Cart state for the whole storefront. Persists to localStorage so a
// refresh keeps the basket. Mounted once in app/layout.tsx.

import * as React from "react";

export type CartItem = {
  slug: string;
  name: string;
  priceCents: number;
  tone: string;
  categorySlug: string;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  /** True once localStorage has been read; gate cart-count badges on this. */
  hydrated: boolean;
  count: number;
  subtotalCents: number;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  setDrawerOpen: (open: boolean) => void;
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (slug: string) => void;
  setQuantity: (slug: string, quantity: number) => void;
  clear: () => void;
};

const CartContext = React.createContext<CartContextValue | null>(null);

const STORAGE_KEY = "hearth-pine-cart-v1";
const MAX_QTY = 12;

function readStoredCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (it): it is CartItem =>
        typeof it === "object" &&
        it !== null &&
        typeof (it as CartItem).slug === "string" &&
        typeof (it as CartItem).priceCents === "number" &&
        typeof (it as CartItem).quantity === "number",
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<CartItem[]>([]);
  const [hydrated, setHydrated] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  React.useEffect(() => {
    setItems(readStoredCart());
    setHydrated(true);
  }, []);

  React.useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage may be unavailable (private mode); the in-memory cart still works.
    }
  }, [items, hydrated]);

  const addItem = React.useCallback((item: Omit<CartItem, "quantity">, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((it) => it.slug === item.slug);
      if (existing) {
        return prev.map((it) =>
          it.slug === item.slug
            ? { ...it, quantity: Math.min(MAX_QTY, it.quantity + quantity) }
            : it,
        );
      }
      return [...prev, { ...item, quantity: Math.min(MAX_QTY, Math.max(1, quantity)) }];
    });
    setDrawerOpen(true);
  }, []);

  const removeItem = React.useCallback((slug: string) => {
    setItems((prev) => prev.filter((it) => it.slug !== slug));
  }, []);

  const setQuantity = React.useCallback((slug: string, quantity: number) => {
    setItems((prev) => {
      if (quantity < 1) return prev.filter((it) => it.slug !== slug);
      return prev.map((it) =>
        it.slug === slug ? { ...it, quantity: Math.min(MAX_QTY, quantity) } : it,
      );
    });
  }, []);

  const clear = React.useCallback(() => setItems([]), []);
  const openDrawer = React.useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = React.useCallback(() => setDrawerOpen(false), []);

  const value = React.useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, it) => sum + it.quantity, 0);
    const subtotalCents = items.reduce((sum, it) => sum + it.priceCents * it.quantity, 0);
    return {
      items,
      hydrated,
      count,
      subtotalCents,
      drawerOpen,
      openDrawer,
      closeDrawer,
      setDrawerOpen,
      addItem,
      removeItem,
      setQuantity,
      clear,
    };
  }, [items, hydrated, drawerOpen, openDrawer, closeDrawer, addItem, removeItem, setQuantity, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = React.useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
