import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { CatalogView } from "@/components/shop/catalog-view";
import { parseQuery } from "@/lib/catalog";

export async function generateMetadata({ searchParams }: PageProps<"/medicines">): Promise<Metadata> {
  const q = (await searchParams).q;
  const term = typeof q === "string" ? q : undefined;
  return { title: term ? `Search: ${term}` : "Medicines & Healthcare Products", description: "Browse medicines and healthcare products. Search by name, brand or composition and order through WhatsApp." };
}

export default async function MedicinesPage({ searchParams }: PageProps<"/medicines">) {
  const query = parseQuery(await searchParams);
  return (
    <Container className="py-10 sm:py-14">
      <header className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Catalogue</p>
        <h1 className="mt-2 font-display text-4xl text-brand-ink sm:text-5xl">Medicines &amp; healthcare</h1>
        <p className="mt-3 max-w-xl text-muted">Search by medicine name, brand, generic name or composition. Prescription medicines are clearly marked.</p>
      </header>
      <CatalogView query={query} />
    </Container>
  );
}
