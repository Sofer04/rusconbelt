'use client';

import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { PRODUCTS } from '@/data/products';

export interface CartItem {
  id: string;
  slug: string;
  sku: string;
  title: string;
  brand: string;
  image: string;
  quantity: number;
  comment: string;
}

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  hydrated: boolean;
  lastAddedTitle: string | null;
  addItem: (item: Omit<CartItem, 'quantity' | 'comment'> & { quantity?: number; comment?: string }) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  updateComment: (id: string, comment: string) => void;
  clearCart: () => void;
  dismissToast: () => void;
}

const STORAGE_KEY = 'rusconbelt_rfq_cart_v1';
const MAX_ITEMS = 50;
const MAX_COMMENT_LEN = 500;
const MAX_QTY = 9999;

const PRODUCT_BY_ID = new Map(PRODUCTS.map((p) => [p.id, p]));

function sanitizeQty(raw: unknown): number {
  const num = typeof raw === 'number' ? raw : Number(raw);
  if (!Number.isFinite(num)) return 1;
  return Math.max(1, Math.min(MAX_QTY, Math.floor(num)));
}

function sanitizeComment(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  return raw.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').slice(0, MAX_COMMENT_LEN);
}

function sanitizeStoredCart(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const result: CartItem[] = [];

  for (const entry of raw) {
    if (result.length >= MAX_ITEMS) break;
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
    const record = entry as Record<string, unknown>;
    if (typeof record.id !== 'string' || seen.has(record.id)) continue;

    // Доверяем только каноническим данным каталога (защита от localStorage poisoning)
    const product = PRODUCT_BY_ID.get(record.id);
    if (!product) continue;

    seen.add(product.id);
    result.push({
      id: product.id,
      slug: product.slug,
      sku: product.sku,
      title: product.title,
      brand: product.brand,
      image: product.image,
      quantity: sanitizeQty(record.quantity),
      comment: sanitizeComment(record.comment),
    });
  }

  return result;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [lastAddedTitle, setLastAddedTitle] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw && raw.length <= 65_536) {
        const parsed: unknown = JSON.parse(raw);
        setItems(sanitizeStoredCart(parsed));
      }
    } catch {
      // ignore malformed storage data
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items, hydrated]);

  useEffect(() => {
    if (!lastAddedTitle) return;
    const timer = window.setTimeout(() => setLastAddedTitle(null), 3200);
    return () => window.clearTimeout(timer);
  }, [lastAddedTitle]);

  const addItem = useCallback(
    (incoming: Omit<CartItem, 'quantity' | 'comment'> & { quantity?: number; comment?: string }) => {
      const canonical = PRODUCT_BY_ID.get(incoming.id);
      if (!canonical) return;
      const qty = sanitizeQty(incoming.quantity ?? 1);
      const comment = sanitizeComment(incoming.comment ?? '');

      setItems((prev) => {
        const existing = prev.find((p) => p.id === canonical.id);
        if (existing) {
          return prev.map((p) =>
            p.id === canonical.id
              ? { ...p, quantity: Math.min(MAX_QTY, p.quantity + qty) }
              : p
          );
        }
        if (prev.length >= MAX_ITEMS) return prev;
        return [
          ...prev,
          {
            id: canonical.id,
            slug: canonical.slug,
            sku: canonical.sku,
            title: canonical.title,
            brand: canonical.brand,
            image: canonical.image,
            quantity: qty,
            comment,
          },
        ];
      });
      setLastAddedTitle(canonical.title);
    },
    []
  );

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    const safe = sanitizeQty(quantity);
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, quantity: safe } : item)));
  }, []);

  const updateComment = useCallback((id: string, comment: string) => {
    const safe = sanitizeComment(comment);
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, comment: safe } : item)));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const dismissToast = useCallback(() => setLastAddedTitle(null), []);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        totalCount,
        hydrated,
        lastAddedTitle,
        addItem,
        removeItem,
        updateQuantity,
        updateComment,
        clearCart,
        dismissToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
