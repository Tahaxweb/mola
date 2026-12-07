"use client";

import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import { products, Grind } from "@/lib/products";

export type CartLine = { slug: string; grind: Grind; qty: number };
type Ctx = {
  lines: CartLine[];
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (slug: string, grind?: Grind, qty?: number) => void;
  setQty: (slug: string, grind: Grind, qty: number) => void;
  count: number;
  subtotal: number;
};

const CartCtx = createContext<Ctx | null>(null);
const KEY = "mola-cart-v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {}
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {}
  }, [lines]);

  const add = useCallback((slug: string, grind: Grind = "Filtre", qty = 1) => {
    setLines((cur) => {
      const i = cur.findIndex((l) => l.slug === slug && l.grind === grind);
      if (i >= 0) return cur.map((l, k) => (k === i ? { ...l, qty: l.qty + qty } : l));
      return [...cur, { slug, grind, qty }];
    });
    setOpen(true);
  }, []);
  const setQty = useCallback((slug: string, grind: Grind, qty: number) => {
    setLines((cur) => cur.flatMap((l) => (l.slug === slug && l.grind === grind ? (qty > 0 ? [{ ...l, qty }] : []) : [l])));
  }, []);

  const value = useMemo<Ctx>(() => {
    const count = lines.reduce((a, l) => a + l.qty, 0);
    const subtotal = lines.reduce((a, l) => a + l.qty * (products.find((p) => p.slug === l.slug)?.price ?? 0), 0);
    return { lines, open, setOpen, add, setQty, count, subtotal };
  }, [lines, open, add, setQty]);

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const c = useContext(CartCtx);
  if (!c) throw new Error("CartProvider eksik");
  return c;
}
