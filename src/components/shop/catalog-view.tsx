import { SearchX } from "lucide-react";
import { Suspense } from "react";
import { CatalogFilters, SortSelect } from "@/components/shop/catalog-filters";
import { ProductGrid } from "@/components/shop/product-grid";
import { LinkButton } from "@/components/ui/button";
import { filterProducts, type CatalogQuery } from "@/lib/catalog";
import { listCategories, listProducts } from "@/lib/repository";

export async function CatalogView({ query, fixedCategory }: { query: CatalogQuery; fixedCategory?: string }) {
  const [categories, all] = await Promise.all([listCategories(), listProducts()]);
  const scope = fixedCategory ? { ...query, category: fixedCategory } : query;
  const pool = fixedCategory ? all.filter((p) => categories.find((c) => c.slug === fixedCategory)?.id === p.categoryId) : all;
  const results = filterProducts(all, categories, scope);
  const brands = [...new Set(pool.map((p) => p.brand))].sort();
  const hasPopularity = all.some((p) => typeof p.popularity === "number");

  return (
    <div className="grid gap-8 lg:grid-cols-[250px_1fr]">
      <Suspense>
        <div className="contents">
          <div className="flex items-center justify-between gap-3 lg:contents">
            <CatalogFilters categories={categories} brands={brands} fixedCategory={fixedCategory} hasPopularity={hasPopularity} total={results.length} />
            <div className="lg:hidden"><SortSelect hasPopularity={hasPopularity} /></div>
          </div>
        </div>
      </Suspense>
      <div>
        <div className="mb-5 hidden items-center justify-between lg:flex">
          <p className="text-sm text-muted" aria-live="polite">{results.length} {results.length === 1 ? "product" : "products"}{query.q ? <> for “<span className="font-medium text-foreground">{query.q}</span>”</> : null}</p>
          <Suspense><SortSelect hasPopularity={hasPopularity} /></Suspense>
        </div>
        <p className="mb-4 text-sm text-muted lg:hidden" aria-live="polite">{results.length} {results.length === 1 ? "product" : "products"}{query.q ? <> for “{query.q}”</> : null}</p>
        {results.length === 0 ? (
          <div className="flex flex-col items-center rounded-3xl border border-dashed border-line bg-mint/40 px-6 py-16 text-center">
            <SearchX className="h-10 w-10 text-brand" aria-hidden />
            <h2 className="mt-4 font-display text-2xl text-brand-ink">No products found</h2>
            <p className="mt-2 max-w-sm text-sm text-muted">Try a different spelling, remove some filters, or ask our team on WhatsApp.</p>
            <LinkButton href={fixedCategory ? `/categories/${fixedCategory}` : "/medicines"} variant="outline" className="mt-6">Clear filters</LinkButton>
          </div>
        ) : (
          <ProductGrid products={results} categories={categories} />
        )}
      </div>
    </div>
  );
}
