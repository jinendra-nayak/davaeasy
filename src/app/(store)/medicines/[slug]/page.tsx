import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, FileText, MessageCircle, Snowflake, ShieldAlert } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { AddToBagButton } from "@/components/shop/add-to-bag-button";
import { ProductGrid } from "@/components/shop/product-grid";
import { ProductVisual } from "@/components/shop/product-visual";
import { isPurchasable } from "@/lib/catalog";
import { getProductBySlug, listCategories, listProducts } from "@/lib/repository";
import { discountPercent, formatINR } from "@/lib/utils";
import { MESSAGES, whatsappUrl } from "@/lib/whatsapp";

export async function generateMetadata({ params }: PageProps<"/medicines/[slug]">): Promise<Metadata> {
  const p = await getProductBySlug((await params).slug);
  if (!p) return { title: "Product not found" };
  const title = `${p.name} — ${p.brand}`;
  const description = `${p.name} (${p.dosageForm}, ${p.packSize}). ${p.requiresPrescription ? "Prescription required. " : ""}MRP ${formatINR(p.mrp)}. Order via WhatsApp from davaeasy.`;
  return { title, description, openGraph: { title, description }, robots: p.isDemo ? { index: false } : undefined };
}

export default async function ProductPage({ params }: PageProps<"/medicines/[slug]">) {
  const product = await getProductBySlug((await params).slug);
  if (!product) notFound();
  const [categories, all] = await Promise.all([listCategories(), listProducts()]);
  const category = categories.find((c) => c.id === product.categoryId);
  const related = all.filter((p) => p.categoryId === product.categoryId && p.id !== product.id).slice(0, 4);
  const off = discountPercent(product.mrp, product.price);
  const buyable = isPurchasable(product);
  const spec: [string, string][] = [
    ["Brand", product.brand], ["Manufacturer", product.manufacturer], ["Composition", product.composition], ["Generic name", product.genericName],
    ["Strength", product.strength], ["Dosage form", product.dosageForm], ["Pack size", product.packSize],
  ];

  return (
    <Container className="py-8 sm:py-12">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
        <Link href="/medicines" className="hover:text-brand">Medicines</Link>
        {category && <> / <Link href={`/categories/${category.slug}`} className="hover:text-brand">{category.name}</Link></>}
      </nav>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-line">
          <ProductVisual product={product} categoryIndex={categories.findIndex((c) => c.id === product.categoryId)} sizes="(min-width:1024px) 50vw, 100vw" priority />
          {product.isDemo && <Badge tone="demo" className="absolute right-4 top-4">Demo product</Badge>}
        </div>

        <div>
          <p className="text-sm font-semibold text-brand">{product.brand}</p>
          <h1 className="mt-1 font-display text-3xl leading-tight text-brand-ink sm:text-4xl">{product.name}</h1>
          <p className="mt-2 text-muted">{[product.strength !== "—" ? product.strength : null, product.dosageForm, product.packSize].filter(Boolean).join(" · ")}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.requiresPrescription && <Badge tone="rx"><FileText className="h-3 w-3" />Prescription required</Badge>}
            {buyable ? <Badge tone="success">Available</Badge> : <Badge tone="danger">Currently unavailable</Badge>}
          </div>

          <div className="mt-6 flex flex-wrap items-baseline gap-3">
            <span className="text-3xl font-bold text-brand-ink">{formatINR(product.price)}</span>
            {off > 0 && <><span className="text-lg text-muted line-through">{formatINR(product.mrp)}</span><Badge tone="success">{off}% off MRP</Badge></>}
            {off === 0 && <span className="text-sm text-muted">MRP {formatINR(product.mrp)}</span>}
          </div>
          <p className="mt-1 text-xs text-muted">Inclusive of taxes as applicable. Final amount and delivery confirmed on WhatsApp.</p>

          {product.requiresPrescription && (
            <div role="note" className="mt-5 flex gap-3 rounded-2xl bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
              <p>This medicine needs a valid prescription. Adding it to your bag does not confirm your order. A pharmacist must verify your prescription before it can be supplied. Please share the prescription only through the channel our team confirms — never in a public link.</p>
            </div>
          )}

          <div className="mt-6 max-w-sm"><AddToBagButton product={product} size="lg" showQuantity /></div>
          <a href={whatsappUrl(product.requiresPrescription ? MESSAGES.prescription(product.name) : MESSAGES.enquiry(product.name))} target="_blank" rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-brand hover:underline"><MessageCircle className="h-4 w-4" />Ask about this product on WhatsApp</a>

          <dl className="mt-8 divide-y divide-line rounded-2xl border border-line">
            {spec.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[130px_1fr] gap-3 px-4 py-3 text-sm"><dt className="text-muted">{k}</dt><dd className="font-medium text-brand-ink">{v}</dd></div>
            ))}
            <div className="grid grid-cols-[130px_1fr] gap-3 px-4 py-3 text-sm"><dt className="text-muted">MRP</dt><dd className="font-medium text-brand-ink">{formatINR(product.mrp)}</dd></div>
          </dl>
        </div>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {[
          { icon: FileText, t: "Description", d: product.description },
          { icon: Snowflake, t: "Storage", d: product.storage },
          { icon: AlertTriangle, t: "Safety information", d: product.safetyInfo },
        ].map(({ icon: I, t, d }) => (
          <section key={t} className="rounded-3xl bg-mint/60 p-6">
            <h2 className="flex items-center gap-2 font-semibold text-brand-ink"><I className="h-4 w-4 text-brand" aria-hidden />{t}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
          </section>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted">Product information on this page is not medical advice. Always read the manufacturer’s label and consult a doctor or pharmacist.</p>

      {related.length > 0 && (
        <section className="mt-20" aria-labelledby="related">
          <SectionHeading title="Related products" />
          <ProductGrid products={related} categories={categories} />
        </section>
      )}
    </Container>
  );
}
