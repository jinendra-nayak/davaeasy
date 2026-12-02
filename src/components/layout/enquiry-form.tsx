"use client";
import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import { SITE } from "@/lib/config";
import { whatsappUrl } from "@/lib/whatsapp";

export function EnquiryForm() {
  const [err, setErr] = useState<{ name?: string; message?: string }>({});
  return (
    <form noValidate className="space-y-5" onSubmit={(e) => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      const name = String(f.get("name") ?? "").trim();
      const message = String(f.get("message") ?? "").trim();
      const errs = { name: name.length < 2 ? "Enter your name." : undefined, message: message.length < 5 ? "Tell us how we can help." : undefined };
      setErr(errs);
      if (errs.name || errs.message) return;
      window.open(whatsappUrl(`Hello ${SITE.name}, this is ${name}.\n\n${message}`), "_blank", "noopener,noreferrer");
    }}>
      <Field label="Your name" htmlFor="enq-name" error={err.name}><Input id="enq-name" name="name" autoComplete="name" aria-invalid={!!err.name} /></Field>
      <Field label="How can we help?" htmlFor="enq-msg" error={err.message}><Textarea id="enq-msg" name="message" rows={4} aria-invalid={!!err.message} /></Field>
      <Button type="submit" variant="whatsapp" size="lg" className="w-full"><MessageCircle className="h-5 w-5" />Send enquiry on WhatsApp</Button>
      <p className="text-xs text-muted">Opens WhatsApp with your message ready to send. Please don’t include prescriptions or health records here.</p>
    </form>
  );
}
