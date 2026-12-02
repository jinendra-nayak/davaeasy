import Link from "next/link";
import { FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { AddToBagButton } from "@/components/shop/add-to-bag-button";
import { ProductVisual } from "@/components/shop/product-visual";
import { isPurchasable } from "@/lib/catalog";
import { cn, discountPercent, formatINR } from "@/lib/utils";
import type { Product } from "@/lib/types";

export function ProductCard({ product, categoryIndex, priority }: { product: Product; categoryIndex: number; priority?: boolean }) {
  const off = discountPercent(product.mrp, product.price);
  const unavailable = !isPurchasable(product);
  const meta = [product.strength !== "—" ? product.strength : null, product.dosageForm, product.packSize].filter(Boolean);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <Link href={`/medicines/${product.slug}`} className="relative block aspect-[4/3.4] overflow-hidden" aria-label={`View ${product.name}`}>
        <div className={cn("absolute inset-0 transition-transform duration-500 group-hover:scale-[1.04]", unavailable && "opacity-60 grayscale-[40%]")}>
          <ProductVisual product={product} categoryIndex={categoryIndex} priority={priority} />
        </div>
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.requiresPrescription && <Badge tone="rx"><FileText className="h-3 w-3" />Rx required</Badge>}
          {off > 0 && <Badge tone="success">{off}% off</Badge>}
        </div>
        {unavailable && <Badge tone="danger" className="absolute bottom-3 left-3">Unavailable</Badge>}
        {product.isDemo && <Badge tone="demo" className="absolute right-3 top-3">Demo</Badge>}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium text-brand">{product.brand}</p>
        <h3 className="mt-1 line-clamp-2 min-h-[2.6rem] text-[15px] font-semibold leading-snug text-brand-ink">
          <Link href={`/medicines/${product.slug}`} className="hover:text-brand">{product.name}</Link>
        </h3>
        <p className="mt-1.5 text-xs text-muted">{meta.join(" · ")}</p>
        <div className="mt-auto pt-4">
          <div className="mb-3 flex items-baseline gap-2">
            <span className="text-lg font-bold text-brand-ink">{formatINR(product.price)}</span>
            {off > 0 && <span className="text-sm text-muted line-through">{formatINR(product.mrp)}</span>}
            <span className="ml-auto text-[11px] text-muted">MRP {formatINR(product.mrp)}</span>
          </div>
          <AddToBagButton product={product} size="sm" />
        </div>
      </div>
    </article>
  );
}
