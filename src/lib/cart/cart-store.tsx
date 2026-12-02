"use client";

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { MAX_QTY_PER_ITEM } from "@/lib/config";
import type { Product } from "@/lib/types";

export interface BagItem {
  productId: string;
  slug: string;
  name: string;
  brand: string;
  strength: string;
  packSize: string;
  price: number;
  mrp: number;
  imageUrl?: string | null;
  requiresPrescription: boolean;
  categoryId: string;
  /** max orderable quantity (min of stock and global cap) when added */
  max: number;
  quantity: number;
}

const noopSubscribe = () => () => {};
const KEY = "davaeasy.bag.v1";
const EMPTY: BagItem[] = [];

// ---- external store backed by localStorage (also syncs across tabs) ----
let cache: BagItem[] | null = null;
const listeners = new Set<() => void>();

function read(): BagItem[] {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as BagItem[]) : [];
    cache = Array.isArray(parsed) ? parsed.filter((i) => i && i.productId && i.quantity > 0) : [];
  } catch {
    cache = [];
  }
  return cache;
}
function write(next: BagItem[]) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable: bag lives for this session only */
  }
  listeners.forEach((l) => l());
}
function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export type AddResult = { ok: true; capped: boolean } | { ok: false; reason: string };

interface BagContext {
  items: BagItem[];
  ready: boolean;
  count: number;
  subtotal: number;
  hasPrescriptionItems: boolean;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (p: Product, qty?: number) => AddResult;
  setQty: (productId: string, qty: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
  quantityOf: (productId: string) => number;
}

const Ctx = createContext<BagContext | null>(null);

export function BagProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(subscribe, read, () => EMPTY);
  const ready = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const [open, setOpen] = useState(false);

  const add = useCallback((p: Product, qty = 1): AddResult => {
    if (!p.available || p.stock <= 0) return { ok: false, reason: "This product is currently unavailable." };
    const max = Math.min(p.stock, MAX_QTY_PER_ITEM);
    const cur = read();
    const existing = cur.find((i) => i.productId === p.id);
    const wanted = (existing?.quantity ?? 0) + qty;
    const quantity = Math.min(wanted, max);
    const snapshot: BagItem = {
      productId: p.id, slug: p.slug, name: p.name, brand: p.brand, strength: p.strength, packSize: p.packSize,
      price: p.price, mrp: p.mrp, imageUrl: p.imageUrl, requiresPrescription: p.requiresPrescription,
      categoryId: p.categoryId, max, quantity,
    };
    write(existing ? cur.map((i) => (i.productId === p.id ? snapshot : i)) : [...cur, snapshot]);
    return { ok: true, capped: wanted > max };
  }, []);

  const setQty = useCallback((productId: string, qty: number) => {
    const cur = read();
    if (qty <= 0) return write(cur.filter((i) => i.productId !== productId));
    write(cur.map((i) => (i.productId === productId ? { ...i, quantity: Math.min(qty, i.max) } : i)));
  }, []);
  const remove = useCallback((id: string) => write(read().filter((i) => i.productId !== id)), []);
  const clear = useCallback(() => write([]), []);

  const value = useMemo<BagContext>(
    () => ({
      items, ready, open, setOpen, add, setQty, remove, clear,
      count: items.reduce((n, i) => n + i.quantity, 0),
      subtotal: items.reduce((t, i) => t + i.price * i.quantity, 0),
      hasPrescriptionItems: items.some((i) => i.requiresPrescription),
      quantityOf: (id) => items.find((i) => i.productId === id)?.quantity ?? 0,
    }),
    [items, ready, open, add, setQty, remove, clear],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useBag() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useBag must be used within BagProvider");
  return c;
}
