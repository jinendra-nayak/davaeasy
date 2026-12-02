"use client";
import { motion } from "framer-motion";
import { ShieldCheck, MessageCircle, Truck } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ProductVisual } from "@/components/shop/product-visual";

const tiles = [
  { form: "Tablet", brand: "Micro Labs", name: "Dolo 650", imageUrl: "/images/products/dolo-650.jpg", idx: 0, cls: "left-[4%] top-[6%] w-[46%] rotate-[-4deg]" },
  { form: "Syrup", brand: "Glenmark", name: "Ascoril Syrup", imageUrl: "/images/products/cough-syrup.jpg", idx: 2, cls: "right-[2%] top-[0%] w-[42%] rotate-[3deg]" },
  { form: "Device", brand: "Omron", name: "BP Monitor", imageUrl: "/images/products/digital-bp-monitor.jpg", idx: 1, cls: "left-[12%] bottom-[4%] w-[44%] rotate-[2deg]" },
  { form: "Gel", brand: "Sun Pharma", name: "Volini Gel", imageUrl: "/images/products/volini-gel.jpg", idx: 3, cls: "right-[6%] bottom-[10%] w-[40%] rotate-[-3deg]" },
] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-mint to-white">
      <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:py-24">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-brand shadow-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />Serving Ahmedabad, Gujarat
          </p>
          <h1 className="font-display text-[2.6rem] leading-[1.05] tracking-tight text-brand-ink sm:text-6xl lg:text-[4.2rem]">
            Your Health Essentials, <em className="text-brand">Delivered with Care.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Explore medicines, healthcare essentials and everyday wellness products. Find what you need and order conveniently through WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href="/medicines" size="lg">Shop Medicines</LinkButton>
            <LinkButton href="/categories" size="lg" variant="outline">Explore Healthcare</LinkButton>
          </div>
          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-brand-ink/80">
            {[[MessageCircle, "Order on WhatsApp"], [ShieldCheck, "Prescription checks"], [Truck, "Delivery confirmed by our team"]].map(([Icon, t]) => {
              const I = Icon as typeof Truck;
              return <li key={t as string} className="flex items-center gap-2"><I className="h-4 w-4 text-brand" aria-hidden />{t as string}</li>;
            })}
          </ul>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }} className="relative mx-auto aspect-square w-full max-w-lg" aria-hidden>
          <div className="absolute inset-0 rounded-[3rem] bg-mint-2/60" />
          <div className="absolute inset-[8%] rounded-[50%_50%_2.5rem_2.5rem/38%_38%_2.5rem_2.5rem] bg-white shadow-soft" />
          {tiles.map((t, i) => (
            <motion.div key={t.name} className={`absolute aspect-square overflow-hidden rounded-3xl border border-line bg-white shadow-lift ${t.cls}`}
              animate={{ y: [0, i % 2 ? 6 : -6, 0] }} transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut" }}>
              <div className="relative h-full w-full"><ProductVisual product={{ name: t.name, imageUrl: t.imageUrl, dosageForm: t.form, brand: t.brand }} categoryIndex={t.idx} /></div>
            </motion.div>
          ))}
          <div className="absolute bottom-[-1%] left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-brand-ink px-4 py-2.5 text-xs font-medium text-white shadow-lift">
            <MessageCircle className="h-4 w-4 text-[#25D366]" />Add to bag → confirm on WhatsApp
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
