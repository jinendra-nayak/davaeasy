"use client";
import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, ExternalLink, FileText, ShoppingBag } from "lucide-react";
import { useBag } from "@/lib/cart/cart-store";
import { CustomerDetailsForm } from "@/components/cart/customer-details-form";
import { QuantitySelector } from "@/components/shop/quantity-selector";
import { Badge } from "@/components/ui/badge";
import { Button, LinkButton } from "@/components/ui/button";
import { LIVE_SALES } from "@/lib/config";
import { buildOrderMessage, deliveryEstimate, newReference, whatsappUrl } from "@/lib/whatsapp";
import { formatINR } from "@/lib/utils";

export function CheckoutClient() {
  const { items, ready, subtotal, setQty, remove, hasPrescriptionItems, clear } = useBag();
  const [sent, setSent] = useState<{ reference: string; url: string } | null>(null);
  const [blocked, setBlocked] = useState(false);
  const delivery = deliveryEstimate(subtotal);

  if (!ready) return <div className="h-64 animate-pulse rounded-3xl bg-mint" aria-busy />;

  if (items.length === 0 && !sent) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center rounded-3xl border border-dashed border-line bg-mint/40 px-6 py-16 text-center">
        <ShoppingBag className="h-10 w-10 text-brand" />
        <h2 className="mt-4 font-display text-2xl text-brand-ink">Your bag is empty</h2>
        <p className="mt-2 text-sm text-muted">Add medicines or healthcare products before placing a WhatsApp order.</p>
        <LinkButton href="/medicines" className="mt-6">Shop Medicines</LinkButton>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_420px] lg:gap-12">
      <div className="order-2 lg:order-1">
        {sent && (
          <div role="status" className="mb-8 rounded-3xl border border-brand/20 bg-mint p-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-brand" aria-hidden />
              <div>
                <h2 className="font-display text-2xl text-brand-ink">Your order message is ready</h2>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink/80">Please send it on WhatsApp. Our team will confirm availability and the order. <strong>Your order is not confirmed until our team replies.</strong></p>
                <p className="mt-2 text-sm text-muted">Reference: <span className="font-mono font-semibold text-brand-ink">{sent.reference}</span> — quote this if you contact us. Your bag is kept in case you need to try again.</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a href={sent.url} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-medium text-[#073b1c]"><ExternalLink className="h-4 w-4" />Open WhatsApp again</a>
                  <Button variant="outline" onClick={() => { clear(); setSent(null); }}>I’ve sent it — clear my bag</Button>
                </div>
              </div>
            </div>
          </div>
        )}
        {blocked && <p role="alert" className="mb-6 rounded-2xl bg-amber-50 p-4 text-sm text-amber-900">Your browser blocked the WhatsApp window. Use the “Open WhatsApp” button below to continue.</p>}

        <h2 className="mb-5 font-display text-2xl text-brand-ink">Your details</h2>
        <CustomerDetailsForm
          disabled={items.length === 0}
          onSubmit={(c) => {
            if (items.length === 0) return;
            // Re-validate quantities against the cap before building the message
            const valid = items.filter((i) => i.quantity > 0 && i.quantity <= i.max);
            if (valid.length !== items.length) return;
            const reference = newReference();
            const text = buildOrderMessage(items, c, reference);
            const url = whatsappUrl(text);
            const w = window.open(url, "_blank", "noopener,noreferrer");
            setBlocked(!w);
            setSent({ reference, url });
          }}
        />
      </div>

      <aside className="order-1 h-fit rounded-3xl border border-line bg-white p-6 shadow-soft lg:sticky lg:top-28 lg:order-2">
        <h2 className="font-display text-2xl text-brand-ink">Order summary</h2>
        <ul className="mt-4 divide-y divide-line">
          {items.map((i) => (
            <li key={i.productId} className="flex gap-3 py-3.5">
              <div className="min-w-0 flex-1">
                <Link href={`/medicines/${i.slug}`} className="line-clamp-2 text-sm font-semibold text-brand-ink hover:text-brand">{i.name}</Link>
                <p className="text-xs text-muted">{i.packSize}</p>
                {i.requiresPrescription && <Badge tone="rx" className="mt-1"><FileText className="h-3 w-3" />Rx required</Badge>}
                <div className="mt-2 flex items-center gap-3">
                  <QuantitySelector size="sm" value={i.quantity} max={i.max} label={i.name} onChange={(n) => setQty(i.productId, n)} />
                  <button type="button" onClick={() => remove(i.productId)} className="text-xs text-muted underline-offset-2 hover:text-danger hover:underline">Remove</button>
                </div>
              </div>
              <span className="text-sm font-bold">{formatINR(i.price * i.quantity)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-3 space-y-1.5 border-t border-line pt-4 text-sm">
          <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd>{formatINR(subtotal)}</dd></div>
          <div className="flex justify-between"><dt className="text-muted">Delivery</dt><dd>{delivery.label}</dd></div>
          <div className="flex justify-between pt-2 text-base"><dt className="font-semibold">Estimated total</dt><dd className="font-bold text-brand-ink">{formatINR(subtotal + delivery.amount)}</dd></div>
        </dl>
        {hasPrescriptionItems && <p className="mt-4 rounded-xl bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">Prescription medicines require a valid prescription and pharmacist verification. They are not confirmed automatically.</p>}
        {!LIVE_SALES && <p className="mt-4 rounded-xl bg-slate-100 p-3 text-xs leading-relaxed text-slate-600">Demo mode: this message will be marked as a test enquiry. Prices and products are sample data.</p>}
        <p className="mt-4 text-xs text-muted">Estimates only. Final price, availability and delivery are confirmed by our team on WhatsApp.</p>
        <LinkButton href="/medicines" variant="ghost" size="sm" className="mt-3 w-full">Continue shopping</LinkButton>
      </aside>
    </div>
  );
}
