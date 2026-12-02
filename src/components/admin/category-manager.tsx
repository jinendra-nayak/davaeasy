"use client";
import { useActionState, useTransition } from "react";
import { ArrowDown, ArrowUp, Trash2 } from "lucide-react";
import { deleteCategoryAction, moveCategoryAction, saveCategoryAction } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { CategoryIcon, ICON_NAMES } from "@/components/shop/category-icon";
import type { Category } from "@/lib/types";

function CategoryForm({ category }: { category?: Category }) {
  const [state, action, pending] = useActionState(saveCategoryAction, undefined);
  const k = category?.id ?? "new";
  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2">
      {category && <input type="hidden" name="id" value={category.id} />}
      <Field label="Name" htmlFor={`n-${k}`}><Input id={`n-${k}`} name="name" defaultValue={category?.name} required /></Field>
      <Field label="Icon" htmlFor={`i-${k}`}><Select id={`i-${k}`} name="icon" defaultValue={category?.icon ?? "stethoscope"}>{ICON_NAMES.map((n) => <option key={n}>{n}</option>)}</Select></Field>
      <div className="sm:col-span-2"><Field label="Description" htmlFor={`d-${k}`}><Textarea id={`d-${k}`} name="description" rows={2} defaultValue={category?.description} /></Field></div>
      <Field label="Image (optional)" htmlFor={`im-${k}`}><input id={`im-${k}`} name="image" type="file" accept="image/png,image/jpeg,image/webp" className="block w-full text-sm file:mr-3 file:rounded-full file:border-0 file:bg-mint file:px-4 file:py-2 file:text-sm" /></Field>
      <div className="flex items-end gap-3"><Button type="submit" size="sm" disabled={pending}>{pending ? "Saving…" : category ? "Save" : "Create category"}</Button>
        {state?.error && <span role="alert" className="text-sm text-danger">{state.error}</span>}{state?.ok && <span role="status" className="text-sm text-brand">{state.ok}</span>}</div>
    </form>
  );
}

export function CategoryManager({ categories }: { categories: Category[] }) {
  const [pending, start] = useTransition();
  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-line bg-white p-6"><h2 className="mb-4 font-display text-xl text-brand-ink">New category</h2><CategoryForm /></section>
      <ul className="space-y-3">
        {categories.map((c, i) => (
          <li key={c.id} className="rounded-3xl border border-line bg-white p-5">
            <details>
              <summary className="flex cursor-pointer list-none items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-brand"><CategoryIcon name={c.icon} className="h-5 w-5" /></span>
                <span className="flex-1 font-semibold text-brand-ink">{i + 1}. {c.name}<span className="ml-2 text-xs font-normal text-muted">/{c.slug}</span></span>
                <span className="text-xs text-brand">Edit</span>
              </summary>
              <div className="mt-5 border-t border-line pt-5"><CategoryForm category={c} /></div>
            </details>
            <div className="mt-3 flex gap-1 border-t border-line pt-3">
              <Button size="icon" variant="ghost" disabled={pending || i === 0} aria-label={`Move ${c.name} up`} onClick={() => start(() => moveCategoryAction(c.id, -1))}><ArrowUp className="h-4 w-4" /></Button>
              <Button size="icon" variant="ghost" disabled={pending || i === categories.length - 1} aria-label={`Move ${c.name} down`} onClick={() => start(() => moveCategoryAction(c.id, 1))}><ArrowDown className="h-4 w-4" /></Button>
              <Button size="icon" variant="ghost" className="ml-auto hover:text-danger" disabled={pending} aria-label={`Delete ${c.name}`}
                onClick={() => { if (confirm(`Delete category “${c.name}”?`)) start(async () => { const r = await deleteCategoryAction(c.id); if (r?.error) alert(r.error); }); }}><Trash2 className="h-4 w-4" /></Button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
