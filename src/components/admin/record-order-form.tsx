"use client";
import { useActionState, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { recordOrderAction } from "@/app/admin/actions";
import { Button, LinkButton } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { formatINR } from "@/lib/utils";
import type { Product } from "@/lib/types";

export function RecordOrderForm({ products }: { products: Product[] }) {
  const [state, action, pending] = useActionState(recordOrderAction, undefined);
  const [lines, setLines] = useState([{ id: 1, productId: "", qty: 1 }]);
  const total = lines.reduce((t, l) => t + (products.find((p) => p.id === l.productId)?.price ?? 0) * (l.qty || 0), 0);
  return (
    <form action={action} className="space-y-8">
      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-4 font-display text-xl text-brand-ink">Customer</legend>
        <Field label="Order reference (optional)" htmlFor="reference" hint="Paste the DE-… reference from the WhatsApp message, or leave blank."><Input id="reference" name="reference" /></Field>
        <Field label="Customer name" htmlFor="customerName"><Input id="customerName" name="customerName" required /></Field>
        <Field label="Mobile number" htmlFor="phone"><Input id="phone" name="phone" type="tel" required /></Field>
        <Field label="City" htmlFor="city"><Input id="city" name="city" defaultValue="Ahmedabad" required /></Field>
        <div className="sm:col-span-2"><Field label="Delivery address" htmlFor="address"><Textarea id="address" name="address" rows={2} required /></Field></div>
        <Field label="PIN code" htmlFor="pincode"><Input id="pincode" name="pincode" inputMode="numeric" maxLength={6} required /></Field>
        <Field label="Instructions" htmlFor="notes"><Input id="notes" name="notes" /></Field>
      </fieldset>
      <fieldset>
        <legend className="mb-4 font-display text-xl text-brand-ink">Items</legend>
        <ul className="space-y-3">
          {lines.map((l, i) => (
            <li key={l.id} className="flex items-end gap-3">
              <div className="flex-1"><Field label={i === 0 ? "Product" : "Product " + (i + 1)} htmlFor={`p${l.id}`}>
                <Select id={`p${l.id}`} name="productId" value={l.productId} onChange={(e) => setLines((s) => s.map((x) => x.id === l.id ? { ...x, productId: e.target.value } : x))}>
                  <option value="">Select product…</option>{products.map((p) => <option key={p.id} value={p.id}>{p.name} — {formatINR(p.price)}{p.requiresPrescription ? " (Rx)" : ""}</option>)}
                </Select></Field></div>
              <div className="w-24"><Field label="Qty" htmlFor={`q${l.id}`}><Input id={`q${l.id}`} name="qty" type="number" min={1} value={l.qty} onChange={(e) => setLines((s) => s.map((x) => x.id === l.id ? { ...x, qty: Number(e.target.value) } : x))} /></Field></div>
              <Button variant="ghost" size="icon" aria-label="Remove line" disabled={lines.length === 1} onClick={() => setLines((s) => s.filter((x) => x.id !== l.id))}><Trash2 className="h-4 w-4" /></Button>
            </li>
          ))}
        </ul>
        <Button variant="outline" size="sm" className="mt-3" onClick={() => setLines((s) => [...s, { id: Date.now(), productId: "", qty: 1 }])}><Plus className="h-4 w-4" />Add item</Button>
        <p className="mt-4 text-sm text-muted">Estimated total: <strong className="text-brand-ink">{formatINR(total)}</strong></p>
      </fieldset>
      {state?.error && <p role="alert" className="rounded-xl bg-orange-50 p-3 text-sm text-danger">{state.error}</p>}
      <div className="flex gap-3"><Button type="submit" disabled={pending}>{pending ? "Recording…" : "Record order"}</Button><LinkButton href="/admin/orders" variant="outline">Cancel</LinkButton></div>
    </form>
  );
}
