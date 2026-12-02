import type { Metadata } from "next";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { EnquiryForm } from "@/components/layout/enquiry-form";
import { SITE, WHATSAPP } from "@/lib/config";
import { MESSAGES, whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = { title: "Contact", description: `Contact ${SITE.name} on WhatsApp or by phone.` };

export default function ContactPage() {
  return (
    <Container className="py-12 sm:py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Contact</p>
      <h1 className="mt-2 font-display text-4xl text-brand-ink sm:text-5xl">We’re a message away.</h1>
      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <ul className="space-y-4">
          <li><a href={whatsappUrl(MESSAGES.contact)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-3xl bg-[#25D366] p-6 text-[#073b1c] shadow-soft transition hover:shadow-lift">
            <MessageCircle className="h-8 w-8" aria-hidden /><span><span className="block text-lg font-semibold">Chat on WhatsApp</span><span className="text-sm">{WHATSAPP.display}</span></span></a></li>
          <li><a href={`tel:${WHATSAPP.tel}`} className="flex items-center gap-4 rounded-3xl border border-line p-6 transition hover:border-brand">
            <Phone className="h-8 w-8 text-brand" aria-hidden /><span><span className="block text-lg font-semibold text-brand-ink">Call us</span><span className="text-sm text-muted">{WHATSAPP.display}</span></span></a></li>
          <li className="flex items-center gap-4 rounded-3xl border border-line p-6"><MapPin className="h-8 w-8 text-brand" aria-hidden /><span><span className="block text-lg font-semibold text-brand-ink">Service area</span><span className="text-sm text-muted">{SITE.serviceArea}, {SITE.country}</span></span></li>
        </ul>
        <div className="rounded-3xl border border-line p-6 shadow-soft sm:p-8"><h2 className="mb-5 font-display text-2xl text-brand-ink">Send an enquiry</h2><EnquiryForm /></div>
      </div>
    </Container>
  );
}
