import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CategoryIcon } from "@/components/shop/category-icon";
import type { Category } from "@/lib/types";

export function CategoryCard({ category, count }: { category: Category; count?: number }) {
  return (
    <Link href={`/categories/${category.slug}`} className="group relative flex min-h-36 flex-col justify-between overflow-hidden rounded-3xl border border-line bg-mint p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:bg-white hover:shadow-lift">
      {category.imageUrl && <Image src={category.imageUrl} alt="" fill sizes="33vw" className="object-cover opacity-20" />}
      <div className="relative flex items-start justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand shadow-soft transition-colors group-hover:bg-brand group-hover:text-white">
          <CategoryIcon name={category.icon} className="h-6 w-6" />
        </span>
        <ArrowUpRight className="h-5 w-5 text-brand/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" aria-hidden />
      </div>
      <div className="relative mt-6">
        <h3 className="font-display text-xl text-brand-ink">{category.name}</h3>
        {typeof count === "number" && count > 0 && <p className="mt-0.5 text-xs text-muted">{count} {count === 1 ? "product" : "products"}</p>}
      </div>
    </Link>
  );
}
