"use client";
import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { FileText, Pill, ShoppingBag, Trash2, X } from "lucide-react";
import Image from "next/image";
import { useBag, type BagItem } from "@/lib/cart/cart-store";
import { QuantitySelector } from "@/components/shop/quantity-selector";
import { LinkButton, Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { deliveryEstimate } from "@/lib/whatsapp";
import { formatINR } from "@/lib/utils";

function Thumb({ item }: { item: BagItem }) {
  return (
    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-line bg-white">
      {item.imageUrl ? <Image src={item.imageUrl} alt="" fill sizes="64px" className="object-contain p-1" /> : <div className="flex h-full items-center justify-center text-brand"><Pill className="h-6 w-6" aria-hidden /></div>}
    </div>
  );
}

export function ShoppingBagDrawer() {
  const { open, setOpen, items, subtotal, setQty, remove, hasPrescriptionItems, clear } = useBag();
  const delivery = deliveryEstimate(subtotal);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay fixed inset-0 z-50 bg-brand-ink/40 backdrop-blur-sm" />
        <Dialog.Content className="drawer-right fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <div>
              <Dialog.Title className="font-display text-2xl text-brand-ink">Your Bag</Dialog.Title>
              <Dialog.Description className="text-xs text-muted">Review items before ordering on WhatsApp</Dialog.Description>
            </div>
            <Dialog.Close className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-mint" aria-label="Close bag"><X className="h-5 w-5" /></Dialog.Close>
          </div>

          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-mint text-brand"><ShoppingBag className="h-7 w-7" /></span>
              <p className="font-display text-xl text-brand-ink">Your bag is empty</p>
              <p className="text-sm text-muted">Browse medicines and healthcare essentials to get started.</p>
              <LinkButton href="/medicines" onClick={() => setOpen(false)}>Shop Medicines</LinkButton>
            </div>
          ) : (
            <>
              <ul className="flex-1 divide-y divide-line overflow-y-auto px-5">
                {items.map((i) => (
                  <li key={i.productId} className="flex gap-3 py-4">
                    <Thumb item={i} />
                    <div className="min-w-0 flex-1">
                      <Link href={`/medicines/${i.slug}`} onClick={() => setOpen(false)} className="line-clamp-2 text-sm font-semibold text-brand-ink hover:text-brand">{i.name}</Link>
                      <p className="text-xs text-muted">{i.brand} · {i.packSize}</p>
                      {i.requiresPrescription && <Badge tone="rx" className="mt-1"><FileText className="h-3 w-3" />Rx required</Badge>}
                      <div className="mt-2 flex items-center justify-between">
                        <QuantitySelector size="sm" value={i.quantity} max={i.max} label={i.name} onChange={(n) => setQty(i.productId, n)} />
                        <span className="text-sm font-bold">{formatINR(i.price * i.quantity)}</span>
                      </div>
                      {i.quantity >= i.max && <p className="mt-1 text-[11px] text-muted">Maximum quantity reached</p>}
                    </div>
                    <button type="button" onClick={() => remove(i.productId)} aria-label={`Remove ${i.name}`} className="self-start rounded-full p-2 text-muted transition hover:bg-mint hover:text-danger"><Trash2 className="h-4 w-4" /></button>
                  </li>
                ))}
              </ul>
              <div className="space-y-3 border-t border-line bg-mint/50 px-5 py-4">
                {hasPrescriptionItems && (
                  <p className="rounded-xl bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">Your bag has prescription medicines. They are not confirmed automatically — a pharmacist must verify a valid prescription first.</p>
                )}
                <dl className="space-y-1.5 text-sm">
                  <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd className="font-medium">{formatINR(subtotal)}</dd></div>
                  <div className="flex justify-between"><dt className="text-muted">Delivery (estimate)</dt><dd className="font-medium">{delivery.label}</dd></div>
                  <div className="flex justify-between border-t border-line pt-2 text-base"><dt className="font-semibold">Estimated total</dt><dd className="font-bold text-brand-ink">{formatINR(subtotal + delivery.amount)}</dd></div>
                </dl>
                <LinkButton href="/checkout" size="lg" className="w-full" onClick={() => setOpen(false)}>Continue to Order Details</LinkButton>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1" onClick={() => setOpen(false)}>Continue shopping</Button>
                  <Button variant="ghost" size="sm" onClick={clear}>Clear bag</Button>
                </div>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
