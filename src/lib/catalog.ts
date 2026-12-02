import type { Category, Product } from "@/lib/types";

export type SortKey = "relevance" | "popularity" | "price-asc" | "price-desc" | "name";

export interface CatalogQuery {
  q?: string;
  category?: string; // category slug
  brand?: string[];
  min?: number;
  max?: number;
  availability?: "in-stock" | "all";
  rx?: "required" | "not-required" | "all";
  sort?: SortKey;
}

export const isPurchasable = (p: Product) => p.available && p.stock > 0 && !p.archived;

/** Parse Next searchParams into a typed query. */
export function parseQuery(sp: Record<string, string | string[] | undefined>): CatalogQuery {
  const one = (k: string) => (Array.isArray(sp[k]) ? sp[k]![0] : (sp[k] as string | undefined));
  const num = (k: string) => {
    const v = one(k);
    const n = v === undefined || v === "" ? undefined : Number(v);
    return n !== undefined && Number.isFinite(n) ? n : undefined;
  };
  const brandRaw = sp.brand;
  return {
    q: one("q")?.trim() || undefined,
    category: one("category") || undefined,
    brand: brandRaw ? (Array.isArray(brandRaw) ? brandRaw : [brandRaw]) : undefined,
    min: num("min"),
    max: num("max"),
    availability: one("availability") === "in-stock" ? "in-stock" : "all",
    rx: one("rx") === "required" || one("rx") === "not-required" ? (one("rx") as "required" | "not-required") : "all",
    sort: (one("sort") as SortKey) || "relevance",
  };
}

export function filterProducts(products: Product[], categories: Category[], q: CatalogQuery): Product[] {
  const cat = q.category ? categories.find((c) => c.slug === q.category) : undefined;
  const terms = q.q?.toLowerCase().split(/\s+/).filter(Boolean) ?? [];
  let out = products.filter((p) => {
    if (cat && p.categoryId !== cat.id) return false;
    if (q.brand?.length && !q.brand.includes(p.brand)) return false;
    if (q.min !== undefined && p.price < q.min) return false;
    if (q.max !== undefined && p.price > q.max) return false;
    if (q.availability === "in-stock" && !isPurchasable(p)) return false;
    if (q.rx === "required" && !p.requiresPrescription) return false;
    if (q.rx === "not-required" && p.requiresPrescription) return false;
    if (terms.length) {
      const hay = `${p.name} ${p.brand} ${p.genericName} ${p.composition}`.toLowerCase();
      if (!terms.every((t) => hay.includes(t))) return false;
    }
    return true;
  });
  switch (q.sort) {
    case "price-asc": out = [...out].sort((a, b) => a.price - b.price); break;
    case "price-desc": out = [...out].sort((a, b) => b.price - a.price); break;
    case "name": out = [...out].sort((a, b) => a.name.localeCompare(b.name)); break;
    case "popularity": out = [...out].sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0)); break;
  }
  return out;
}
