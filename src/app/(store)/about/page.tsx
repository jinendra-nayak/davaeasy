import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";
import { SITE } from "@/lib/config";

export const metadata: Metadata = { title: "About Us", description: `About ${SITE.name}, a healthcare shopping experience for ${SITE.city}.` };

export default function AboutPage() {
  return (
    <Container className="max-w-3xl py-12 sm:py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">About us</p>
      <h1 className="mt-2 font-display text-4xl leading-tight text-brand-ink sm:text-5xl">Healthcare shopping, made easy.</h1>
      <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
        <p>davaeasy is being built in {SITE.city}, {SITE.state} to make ordering medicines and healthcare essentials simple, transparent and personal.</p>
        <p>You browse, build your bag, and send your order on WhatsApp. A real person confirms availability and your order — nothing is charged online and nothing is automatically approved.</p>
        <p>We take prescriptions seriously. Prescription medicines are clearly marked and need pharmacist verification. We will publish our seller and licensing details here once they are verified.</p>
      </div>
      <div className="mt-10 rounded-3xl bg-mint p-6 text-sm text-brand-ink/80"><strong>Status:</strong> davaeasy is currently a demonstration store. The catalogue, prices and stock are sample data only.</div>
      <div className="mt-8 flex gap-3"><LinkButton href="/medicines">Shop Medicines</LinkButton><LinkButton href="/contact" variant="outline">Contact us</LinkButton></div>
    </Container>
  );
}
