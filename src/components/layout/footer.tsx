import Link from "next/link";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { SITE, WHATSAPP } from "@/lib/config";
import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/ui/container";
import { MESSAGES, whatsappUrl } from "@/lib/whatsapp";

const cols = [
  { title: "Shop", links: [["Medicines", "/medicines"], ["Categories", "/categories"], ["Health & Wellness", "/categories/vitamins-supplements"]] },
  { title: "Company", links: [["About davaeasy", "/about"], ["Contact", "/contact"]] },
  { title: "Policies", links: [["Privacy Policy", "/privacy"], ["Terms & Conditions", "/terms"], ["Returns / Cancellation", "/returns"], ["Prescription Policy", "/prescription-policy"]] },
] as const;

export function Footer() {
  return (
    <footer className="mt-24 bg-brand-ink text-white/80">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">{SITE.tagline} Order through WhatsApp from {SITE.city}, {SITE.state}.</p>
          <ul className="mt-5 space-y-2 text-sm">
            <li><a href={`tel:${WHATSAPP.tel}`} className="inline-flex items-center gap-2 hover:text-white"><Phone className="h-4 w-4" />{WHATSAPP.display}</a></li>
            <li><a href={whatsappUrl(MESSAGES.general)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white"><MessageCircle className="h-4 w-4" />Chat on WhatsApp</a></li>
            <li className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" />{SITE.city}, {SITE.state}</li>
          </ul>
        </div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">{c.title}</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {c.links.map(([label, href]) => <li key={href}><Link href={href} className="transition hover:text-white">{label}</Link></li>)}
            </ul>
          </nav>
        ))}
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-5 text-xs text-white/50 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>Seller / pharmacy arrangement and licence details will be published here once verified. Demo catalogue — not a real inventory.</p>
        </Container>
      </div>
    </footer>
  );
}
