import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { CheckoutClient } from "@/components/cart/checkout-client";

export const metadata: Metadata = { title: "Order via WhatsApp", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <Container className="py-10 sm:py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Almost there</p>
      <h1 className="mt-2 font-display text-4xl text-brand-ink sm:text-5xl">Review &amp; order on WhatsApp</h1>
      <p className="mb-10 mt-3 max-w-xl text-muted">Enter your details and we’ll prepare your order message. You send it on WhatsApp and our team confirms availability — nothing is charged online.</p>
      <CheckoutClient />
    </Container>
  );
}
