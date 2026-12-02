"use client";
import * as Dialog from "@radix-ui/react-dialog";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { useState, useTransition, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/field";
import type { Category } from "@/lib/types";

interface Props {
  categories: Category[];
  brands: string[];
  fixedCategory?: string;
  hasPopularity: boolean;
  total: number;
}

export const SORT_OPTIONS = (hasPopularity: boolean) => [
  { v: "relevance", l: "Relevance" },
  ...(hasPopularity ? [{ v: "popularity", l: "Popularity" }] : []),
  { v: "price-asc", l: "Price: low to high" },
  { v: "price-desc", l: "Price: high to low" },
  { v: "name", l: "Name (A–Z)" },
];

function useParamUpdater() {
  const router = useRouter();
  const path = usePathname();
  const sp = useSearchParams();
  const [pending, start] = useTransition();
  const update = (fn: (p: URLSearchParams) => void) => {
    const p = new URLSearchParams(sp.toString());
    fn(p);
    const qs = p.toString();
    start(() => router.replace(qs ? `${path}?${qs}` : path, { scroll: false }));
  };
  return { sp, update, pending, path };
}

export function SortSelect({ hasPopularity }: { hasPopularity: boolean }) {
  const { sp, update } = useParamUpdater();
  return (
    <div className="flex items-center gap-2">
      <label htmlFor="sort" className="hidden text-sm text-muted sm:block">Sort by</label>
      <Select id="sort" className="h-10 w-auto py-0 text-sm" value={sp.get("sort") ?? "relevance"} onChange={(e) => update((p) => (e.target.value === "relevance" ? p.delete("sort") : p.set("sort", e.target.value)))}>
        {SORT_OPTIONS(hasPopularity).map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
      </Select>
    </div>
  );
}

function FilterBody({ categories, brands, fixedCategory }: Props) {
  const { sp, update, path } = useParamUpdater();
  const selectedBrands = sp.getAll("brand");
  const filtersActive = ["q", "category", "brand", "min", "max", "availability", "rx"].some((k) => sp.has(k));
  const radio = (key: string, value: string, label: string, def = "all") => {
    const cur = sp.get(key) ?? def;
    return (
      <label className="flex cursor-pointer items-center gap-2.5 py-1 text-sm">
        <input type="radio" name={key} checked={cur === value} onChange={() => update((p) => (value === def ? p.delete(key) : p.set(key, value)))} className="h-4 w-4 accent-[var(--brand)]" />{label}
      </label>
    );
  };
  function applyPrice(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    update((p) => {
      for (const k of ["min", "max"]) {
        const v = String(f.get(k) ?? "").trim();
        if (v && Number(v) >= 0) p.set(k, v); else p.delete(k);
      }
    });
  }
  return (
    <div className="space-y-7">
      {filtersActive && <Button variant="ghost" size="sm" className="-ml-3 text-brand" onClick={() => update((p) => { [...p.keys()].filter((k) => k !== "sort").forEach((k) => p.delete(k)); if (fixedCategory) p.delete("category"); })}><X className="h-3.5 w-3.5" />Clear all filters</Button>}
      {!fixedCategory && (
        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-brand-ink">Category</legend>
          <Select aria-label="Category" value={sp.get("category") ?? ""} onChange={(e) => update((p) => (e.target.value ? p.set("category", e.target.value) : p.delete("category")))}>
            <option value="">All categories</option>
            {categories.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}
          </Select>
        </fieldset>
      )}
      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-brand-ink">Brand</legend>
        <div className="max-h-44 space-y-0.5 overflow-y-auto pr-1">
          {brands.map((b) => (
            <label key={b} className="flex cursor-pointer items-center gap-2.5 py-1 text-sm">
              <input type="checkbox" checked={selectedBrands.includes(b)} className="h-4 w-4 rounded accent-[var(--brand)]"
                onChange={(e) => update((p) => { const cur = p.getAll("brand").filter((x) => x !== b); p.delete("brand"); (e.target.checked ? [...cur, b] : cur).forEach((x) => p.append("brand", x)); })} />{b}
            </label>
          ))}
        </div>
      </fieldset>
      <form onSubmit={applyPrice} key={`${sp.get("min")}-${sp.get("max")}-${path}`}>
        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-brand-ink">Price range (₹)</legend>
          <div className="flex items-center gap-2">
            <Input name="min" type="number" inputMode="numeric" min={0} placeholder="Min" aria-label="Minimum price" defaultValue={sp.get("min") ?? ""} />
            <span className="text-muted">–</span>
            <Input name="max" type="number" inputMode="numeric" min={0} placeholder="Max" aria-label="Maximum price" defaultValue={sp.get("max") ?? ""} />
          </div>
          <Button type="submit" variant="secondary" size="sm" className="mt-2 w-full">Apply price</Button>
        </fieldset>
      </form>
      <fieldset>
        <legend className="mb-1 text-sm font-semibold text-brand-ink">Availability</legend>
        {radio("availability", "all", "All products")}{radio("availability", "in-stock", "In stock only")}
      </fieldset>
      <fieldset>
        <legend className="mb-1 text-sm font-semibold text-brand-ink">Prescription</legend>
        {radio("rx", "all", "All")}{radio("rx", "not-required", "No prescription needed")}{radio("rx", "required", "Prescription required")}
      </fieldset>
    </div>
  );
}

export function CatalogFilters(props: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <aside aria-label="Filters" className="sticky top-28 hidden self-start lg:block"><FilterBody {...props} /></aside>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Trigger asChild><Button variant="outline" size="sm" className="lg:hidden"><SlidersHorizontal className="h-4 w-4" />Filters</Button></Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="overlay fixed inset-0 z-50 bg-brand-ink/40 backdrop-blur-sm" />
          <Dialog.Content className="drawer-left fixed inset-y-0 left-0 z-50 flex w-[88%] max-w-sm flex-col bg-white">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <Dialog.Title className="font-display text-2xl text-brand-ink">Filters</Dialog.Title>
              <Dialog.Description className="sr-only">Filter the medicine list</Dialog.Description>
              <Dialog.Close className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-mint" aria-label="Close filters"><X className="h-5 w-5" /></Dialog.Close>
            </div>
            <div className="flex-1 overflow-y-auto p-5"><FilterBody {...props} /></div>
            <div className="border-t border-line p-4"><Button className="w-full" onClick={() => setOpen(false)}>Show {props.total} {props.total === 1 ? "result" : "results"}</Button></div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
