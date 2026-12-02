import { ProductCard } from "@/components/shop/product-card";
import { Skeleton } from "@/components/ui/skeleton";
import type { Category, Product } from "@/lib/types";

export function ProductGrid({ products, categories }: { products: Product[]; categories: Category[] }) {
  const idx = new Map(categories.map((c, i) => [c.id, i]));
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((p, i) => (
        <li key={p.id}><ProductCard product={p} categoryIndex={idx.get(p.categoryId) ?? 0} priority={i < 4} /></li>
      ))}
    </ul>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4" aria-busy="true" aria-label="Loading products">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="overflow-hidden rounded-3xl border border-line">
          <Skeleton className="aspect-[4/3.4] rounded-none" />
          <div className="space-y-2 p-4"><Skeleton className="h-3 w-1/3" /><Skeleton className="h-4 w-4/5" /><Skeleton className="h-3 w-2/3" /><Skeleton className="mt-4 h-9 w-full rounded-full" /></div>
        </div>
      ))}
    </div>
  );
}
