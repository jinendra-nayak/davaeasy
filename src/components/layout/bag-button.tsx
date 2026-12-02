"use client";
import { ShoppingBag } from "lucide-react";
import { useBag } from "@/lib/cart/cart-store";

export function BagButton() {
  const { count, ready, setOpen } = useBag();
  const n = ready ? count : 0;
  return (
    <button type="button" onClick={() => setOpen(true)} aria-label={`Open shopping bag, ${n} ${n === 1 ? "item" : "items"}`}
      className="relative flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-brand-ink transition hover:border-brand hover:text-brand">
      <ShoppingBag className="h-5 w-5" />
      {n > 0 && <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[11px] font-bold text-white">{n}</span>}
    </button>
  );
}
