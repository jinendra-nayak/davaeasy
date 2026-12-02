import { ClipboardCheck, FileCheck2, HeartHandshake, MessageCircle, PackageSearch, ShieldCheck, ShoppingBag, Smartphone, Sparkles } from "lucide-react";
import { Hero } from "@/components/layout/hero";
import { Container, SectionHeading } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";
import { CategoryCard } from "@/components/shop/category-card";
import { ProductGrid } from "@/components/shop/product-grid";
import { listCategories, listProducts } from "@/lib/repository";
import { MESSAGES, whatsappUrl } from "@/lib/whatsapp";

const trust = [
  { icon: FileCheck2, title: "Prescription verification", text: "Prescription medicines are never confirmed automatically. A valid prescription must be verified by a pharmacist first." },
  { icon: PackageSearch, title: "Clear product information", text: "Strength, dosage form, pack size, MRP and prescription status shown on every product." },
  { icon: HeartHandshake, title: "Customer assistance", text: "Talk to our team on WhatsApp for availability, alternatives and order questions." },
  { icon: ShieldCheck, title: "Responsible service", text: "Restricted medicines are handled only as permitted, and only after the required checks." },
];

const steps = [
  { icon: PackageSearch, title: "Find your medicine", text: "Search by name, brand or composition, or browse by category." },
  { icon: ShoppingBag, title: "Add products to your shopping bag", text: "Review quantities and your estimated total at any time." },
  { icon: MessageCircle, title: "Confirm your order through WhatsApp", text: "Send the ready-made message. Our team confirms availability and the order." },
];

export default async function HomePage() {
  const [categories, products] = await Promise.all([listCategories(), listProducts()]);
  const counts = new Map<string, number>();
  products.forEach((p) => counts.set(p.categoryId, (counts.get(p.categoryId) ?? 0) + 1));
  const featured = products.filter((p) => p.featured).slice(0, 8);

  return (
    <>
      <Hero />

      <section aria-labelledby="trust" className="border-y border-line bg-white">
        <Container className="py-10">
          <h2 id="trust" className="sr-only">Why customers can rely on davaeasy</h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trust.map(({ icon: I, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-mint text-brand"><I className="h-5 w-5" aria-hidden /></span>
                <div><h3 className="font-semibold text-brand-ink">{title}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{text}</p></div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="cats" className="py-20">
        <Container>
          <SectionHeading eyebrow="Browse" title="Shop by category" subtitle="From everyday essentials to long-term care." action={<LinkButton href="/categories" variant="outline" size="sm">All categories</LinkButton>} />
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
            {categories.map((c) => <CategoryCard key={c.id} category={c} count={counts.get(c.id)} />)}
          </div>
        </Container>
      </section>

      <section aria-labelledby="featured" className="bg-mint/50 py-20">
        <Container>
          <SectionHeading eyebrow="Featured" title="Popular essentials" subtitle="Sample products shown for demonstration." action={<LinkButton href="/medicines" variant="outline" size="sm">View all medicines</LinkButton>} />
          <ProductGrid products={featured} categories={categories} />
        </Container>
      </section>

      <section aria-labelledby="why" className="py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand">Why davaeasy</p>
            <h2 id="why" className="font-display text-3xl leading-tight text-brand-ink sm:text-5xl">Pharmacy shopping that feels considered.</h2>
            <p className="mt-5 max-w-lg text-muted">We built davaeasy to make ordering healthcare products simple, transparent and personal — with a real person confirming every order.</p>
            <LinkButton href="/about" variant="outline" className="mt-8">About davaeasy</LinkButton>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              [Sparkles, "Transparent pricing", "MRP and selling price are always shown. Discounts appear only when the price is genuinely below MRP."],
              [Smartphone, "Made for mobile", "Browse, build your bag and order from your phone in a few taps."],
              [ClipboardCheck, "Human confirmation", "Every order is confirmed by our team on WhatsApp — nothing is auto-approved."],
              [ShieldCheck, "Careful with prescriptions", "Rx products are clearly labelled and need pharmacist verification."],
            ].map(([I, t, d]) => {
              const Icon = I as typeof Sparkles;
              return (
                <li key={t as string} className="rounded-3xl border border-line bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift">
                  <Icon className="h-6 w-6 text-brand" aria-hidden /><h3 className="mt-4 font-semibold text-brand-ink">{t as string}</h3><p className="mt-1.5 text-sm leading-relaxed text-muted">{d as string}</p>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="how" className="bg-brand-ink py-20 text-white">
        <Container>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#7be0b4]">How ordering works</p>
          <h2 id="how" className="font-display text-3xl sm:text-4xl">Three simple steps</h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map(({ icon: I, title, text }, n) => (
              <li key={title} className="relative rounded-3xl border border-white/10 bg-white/5 p-7">
                <span className="font-display text-5xl text-white/15">{n + 1}</span>
                <I className="mt-4 h-6 w-6 text-[#7be0b4]" aria-hidden />
                <h3 className="mt-3 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-3">
            <LinkButton href="/medicines" size="lg" className="bg-white !text-brand-ink hover:!bg-mint">Start shopping</LinkButton>
            <a href={whatsappUrl(MESSAGES.general)} target="_blank" rel="noopener noreferrer" className="inline-flex h-13 items-center gap-2 rounded-full border border-white/25 px-8 text-base font-medium transition hover:bg-white/10"><MessageCircle className="h-5 w-5" />Ask us on WhatsApp</a>
          </div>
        </Container>
      </section>
    </>
  );
}
