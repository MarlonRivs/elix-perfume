"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type CartLine = {
  perfumeId: number;
  quantity: number;
  name: string;
  price: number;
  sizeMl: number;
};

type CartContextValue = {
  lines: CartLine[];
  totalItems: number;
  addOrUpdate: (
    perfumeId: number,
    quantity: number,
    meta: { name: string; price: number; sizeMl: number },
  ) => void;
  setLineQuantity: (perfumeId: number, quantity: number) => void;
  removeLine: (perfumeId: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);

  const addOrUpdate = useCallback(
    (
      perfumeId: number,
      quantity: number,
      meta: { name: string; price: number; sizeMl: number },
    ) => {
      if (quantity <= 0) return;
      setLines((prev) => {
        const idx = prev.findIndex((l) => l.perfumeId === perfumeId);
        if (idx === -1) {
          return [
            ...prev,
            {
              perfumeId,
              quantity,
              name: meta.name,
              price: meta.price,
              sizeMl: meta.sizeMl,
            },
          ];
        }
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: next[idx].quantity + quantity,
          name: meta.name,
          price: meta.price,
          sizeMl: meta.sizeMl,
        };
        return next;
      });
    },
    [],
  );

  const setLineQuantity = useCallback((perfumeId: number, quantity: number) => {
    setLines((prev) => {
      if (quantity <= 0) {
        return prev.filter((l) => l.perfumeId !== perfumeId);
      }
      const idx = prev.findIndex((l) => l.perfumeId === perfumeId);
      if (idx === -1) return prev;
      const next = [...prev];
      next[idx] = { ...next[idx], quantity };
      return next;
    });
  }, []);

  const removeLine = useCallback((perfumeId: number) => {
    setLines((prev) => prev.filter((l) => l.perfumeId !== perfumeId));
  }, []);

  const clearCart = useCallback(() => setLines([]), []);

  const totalItems = useMemo(
    () => lines.reduce((acc, l) => acc + l.quantity, 0),
    [lines],
  );

  const value = useMemo(
    () => ({
      lines,
      totalItems,
      addOrUpdate,
      setLineQuantity,
      removeLine,
      clearCart,
    }),
    [
      lines,
      totalItems,
      addOrUpdate,
      setLineQuantity,
      removeLine,
      clearCart,
    ],
  );

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
