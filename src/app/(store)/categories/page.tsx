import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { CategoryCard } from "@/components/shop/category-card";
import { listCategories, listProducts } from "@/lib/repository";

export const metadata: Metadata = { title: "Healthcare Categories", description: "Browse healthcare and medicine categories at davaeasy." };

export default async function CategoriesPage() {
  const [cats, products] = await Promise.all([listCategories(), listProducts()]);
  return (
    <Container className="py-10 sm:py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Browse</p>
      <h1 className="mt-2 font-display text-4xl text-brand-ink sm:text-5xl">Healthcare categories</h1>
      <p className="mt-3 max-w-xl text-muted">Find medicines and healthcare products by what you need.</p>
      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
        {cats.map((c) => <CategoryCard key={c.id} category={c} count={products.filter((p) => p.categoryId === c.id).length} />)}
      </div>
    </Container>
  );
}
