"use client";
import { useActionState } from "react";
import { saveProductAction } from "@/app/admin/actions";
import { Button, LinkButton } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import type { Category, Product } from "@/lib/types";

const FORMS = ["Tablet", "Capsule", "Syrup", "Ointment", "Gel", "Drops", "Spray", "Sachet", "Device", "Supply"];

export function ProductForm({ product, categories }: { product?: Product; categories: Category[] }) {
  const [state, action, pending] = useActionState(saveProductAction, undefined);
  const p = product;
  const chk = "h-4 w-4 rounded accent-[var(--brand)]";
  return (
    <form action={action} className="space-y-8">
      {p && <input type="hidden" name="id" value={p.id} />}
      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-4 font-display text-xl text-brand-ink">Basics</legend>
        <Field label="Medicine / product name" htmlFor="name"><Input id="name" name="name" defaultValue={p?.name} required /></Field>
        <Field label="Brand" htmlFor="brand"><Input id="brand" name="brand" defaultValue={p?.brand} required /></Field>
        <Field label="Generic name" htmlFor="genericName"><Input id="genericName" name="genericName" defaultValue={p?.genericName} /></Field>
        <Field label="Manufacturer" htmlFor="manufacturer"><Input id="manufacturer" name="manufacturer" defaultValue={p?.manufacturer} /></Field>
        <div className="sm:col-span-2"><Field label="Composition" htmlFor="composition"><Input id="composition" name="composition" defaultValue={p?.composition} /></Field></div>
        <Field label="Category" htmlFor="categoryId">
          <Select id="categoryId" name="categoryId" defaultValue={p?.categoryId ?? ""} required><option value="" disabled>Select…</option>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</Select>
        </Field>
        <Field label="Dosage form" htmlFor="dosageForm"><Select id="dosageForm" name="dosageForm" defaultValue={p?.dosageForm ?? "Tablet"}>{FORMS.map((f) => <option key={f}>{f}</option>)}</Select></Field>
        <Field label="Strength" htmlFor="strength"><Input id="strength" name="strength" defaultValue={p?.strength} placeholder="e.g. 500 mg" /></Field>
        <Field label="Pack size" htmlFor="packSize"><Input id="packSize" name="packSize" defaultValue={p?.packSize} placeholder="e.g. Strip of 10" /></Field>
      </fieldset>

      <fieldset className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <legend className="mb-4 font-display text-xl text-brand-ink">Pricing &amp; stock</legend>
        <Field label="MRP (₹)" htmlFor="mrp"><Input id="mrp" name="mrp" type="number" step="0.01" min="0" defaultValue={p?.mrp} required /></Field>
        <Field label="Selling price (₹)" htmlFor="price"><Input id="price" name="price" type="number" step="0.01" min="0" defaultValue={p?.price} required /></Field>
        <Field label="Stock" htmlFor="stock"><Input id="stock" name="stock" type="number" min="0" defaultValue={p?.stock ?? 0} required /></Field>
        <Field label="Low-stock alert at" htmlFor="lowStockThreshold"><Input id="lowStockThreshold" name="lowStockThreshold" type="number" min="0" defaultValue={p?.lowStockThreshold ?? 20} /></Field>
        <div className="flex flex-wrap gap-x-8 gap-y-3 sm:col-span-2 lg:col-span-4">
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="available" defaultChecked={p?.available ?? true} className={chk} />Available for sale</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="requiresPrescription" defaultChecked={p?.requiresPrescription} className={chk} />Prescription required</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="featured" defaultChecked={p?.featured} className={chk} />Featured on homepage</label>
        </div>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="mb-4 font-display text-xl text-brand-ink">Information</legend>
        <p className="text-xs text-muted">Enter only verified information from the manufacturer’s label or package insert.</p>
        <Field label="Description" htmlFor="description"><Textarea id="description" name="description" defaultValue={p?.description} /></Field>
        <Field label="Storage" htmlFor="storage"><Textarea id="storage" name="storage" defaultValue={p?.storage} rows={2} /></Field>
        <Field label="Safety information" htmlFor="safetyInfo"><Textarea id="safetyInfo" name="safetyInfo" defaultValue={p?.safetyInfo} /></Field>
        <Field label="Product image" htmlFor="image" hint="PNG, JPG or WebP, up to 2 MB.">
          <input id="image" name="image" type="file" accept="image/png,image/jpeg,image/webp" className="block w-full text-sm file:mr-4 file:rounded-full file:border-0 file:bg-mint file:px-4 file:py-2 file:text-sm file:font-medium file:text-brand-ink" />
        </Field>
        {p?.imageUrl && <p className="text-xs text-muted">Current image: {p.imageUrl}</p>}
      </fieldset>

      {state?.error && <p role="alert" className="rounded-xl bg-orange-50 p-3 text-sm text-danger">{state.error}</p>}
      <div className="flex gap-3"><Button type="submit" disabled={pending}>{pending ? "Saving…" : p ? "Save changes" : "Add product"}</Button><LinkButton href="/admin/products" variant="outline">Cancel</LinkButton></div>
    </form>
  );
}
