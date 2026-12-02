"use client";
import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import { validateCustomer, type CustomerDetails } from "@/lib/whatsapp";

const empty: CustomerDetails = { name: "", phone: "", address: "", city: "Ahmedabad", pincode: "", notes: "" };

export function CustomerDetailsForm({ disabled, onSubmit, submitting }: { disabled?: boolean; submitting?: boolean; onSubmit: (c: CustomerDetails) => void }) {
  const [v, setV] = useState<CustomerDetails>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof CustomerDetails, string>>>({});
  const set = (k: keyof CustomerDetails) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setV((s) => ({ ...s, [k]: e.target.value }));
  const a = (k: keyof CustomerDetails) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-err` : undefined });

  return (
    <form noValidate onSubmit={(e) => {
      e.preventDefault();
      const errs = validateCustomer(v);
      setErrors(errs);
      if (Object.keys(errs).length === 0) onSubmit({ ...v, name: v.name.trim(), phone: v.phone.trim(), address: v.address.trim(), city: v.city.trim(), pincode: v.pincode.trim() });
      else document.getElementById(Object.keys(errs)[0])?.focus();
    }} className="space-y-5">
      <Field label="Full name" htmlFor="name" error={errors.name}><Input id="name" name="name" autoComplete="name" value={v.name} onChange={set("name")} required {...a("name")} /></Field>
      <Field label="Mobile number" htmlFor="phone" error={errors.phone} hint="10-digit Indian mobile number">
        <Input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={v.phone} onChange={set("phone")} required {...a("phone")} />
      </Field>
      <Field label="Delivery address" htmlFor="address" error={errors.address}><Textarea id="address" name="address" autoComplete="street-address" rows={3} value={v.address} onChange={set("address")} required {...a("address")} /></Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="City" htmlFor="city" error={errors.city}><Input id="city" name="city" autoComplete="address-level2" value={v.city} onChange={set("city")} required {...a("city")} /></Field>
        <Field label="PIN code" htmlFor="pincode" error={errors.pincode}><Input id="pincode" name="pincode" inputMode="numeric" maxLength={6} autoComplete="postal-code" value={v.pincode} onChange={set("pincode")} required {...a("pincode")} /></Field>
      </div>
      <Field label="Additional instructions (optional)" htmlFor="notes"><Textarea id="notes" name="notes" rows={2} value={v.notes} onChange={set("notes")} /></Field>
      <Button type="submit" variant="whatsapp" size="lg" className="w-full" disabled={disabled || submitting}>
        <MessageCircle className="h-5 w-5" />Order via WhatsApp
      </Button>
      <p className="text-center text-xs text-muted">Your details are only used to prepare your WhatsApp message. Do not include prescription images or health records here.</p>
    </form>
  );
}
