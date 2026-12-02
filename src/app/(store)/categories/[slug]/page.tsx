import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { CatalogView } from "@/components/shop/catalog-view";
import { parseQuery } from "@/lib/catalog";
import { getCategoryBySlug } from "@/lib/repository";

export async function generateMetadata({ params }: PageProps<"/categories/[slug]">): Promise<Metadata> {
  const c = await getCategoryBySlug((await params).slug);
  return c ? { title: c.name, description: c.description } : {};
}

export default async function CategoryPage({ params, searchParams }: PageProps<"/categories/[slug]">) {
  const { slug } = await params;
  const cat = await getCategoryBySlug(slug);
  if (!cat) notFound();
  const query = parseQuery(await searchParams);
  return (
    <Container className="py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="mb-5 text-sm text-muted"><Link href="/categories" className="hover:text-brand">Categories</Link> / <span className="text-foreground">{cat.name}</span></nav>
      <header className="mb-8">
        <h1 className="font-display text-4xl text-brand-ink sm:text-5xl">{cat.name}</h1>
        <p className="mt-3 max-w-xl text-muted">{cat.description}</p>
      </header>
      <CatalogView query={query} fixedCategory={cat.slug} />
    </Container>
  );
}
