"use client";
import { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuantitySelector } from "@/components/shop/quantity-selector";
import { useBag } from "@/lib/cart/cart-store";
import { isPurchasable } from "@/lib/catalog";
import { MAX_QTY_PER_ITEM } from "@/lib/config";
import type { Product } from "@/lib/types";

export function AddToBagButton({ product, size = "md", className, showQuantity = false }: { product: Product; size?: "sm" | "md" | "lg"; className?: string; showQuantity?: boolean }) {
  const { add, quantityOf, setQty, setOpen } = useBag();
  const [justAdded, setJustAdded] = useState(false);
  const [msg, setMsg] = useState("");
  const inBag = quantityOf(product.id);
  const max = Math.min(product.stock, MAX_QTY_PER_ITEM);

  if (!isPurchasable(product)) {
    return <Button variant="secondary" size={size} disabled className={className}>Currently unavailable</Button>;
  }

  if (showQuantity && inBag > 0) {
    return (
      <div className={className}>
        <div className="flex flex-wrap items-center gap-3">
          <QuantitySelector value={inBag} max={max} label={product.name} onChange={(n) => setQty(product.id, n)} />
          <Button size={size} variant="outline" onClick={() => setOpen(true)}><ShoppingBag className="h-4 w-4" />View bag</Button>
        </div>
        {inBag >= max && <p className="mt-2 text-xs text-muted">Maximum available quantity ({max}) is in your bag.</p>}
      </div>
    );
  }

  return (
    <div className={className}>
      <Button
        size={size}
        className="w-full"
        onClick={() => {
          const r = add(product, 1);
          if (!r.ok) return setMsg(r.reason);
          setMsg(r.capped ? `Only ${max} available per order.` : "");
          setJustAdded(true);
          setTimeout(() => setJustAdded(false), 1400);
          if (!showQuantity) return;
        }}
      >
        {justAdded ? <><Check className="h-4 w-4" />Added</> : <><ShoppingBag className="h-4 w-4" />Add to Bag</>}
      </Button>
      <p className="sr-only" aria-live="polite">{justAdded ? `${product.name} added to bag` : ""}</p>
      {msg && <p className="mt-1.5 text-xs text-danger" role="alert">{msg}</p>}
    </div>
  );
}
