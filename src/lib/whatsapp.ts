import { DELIVERY, LIVE_SALES, SITE, WHATSAPP } from "@/lib/config";
import { formatINR } from "@/lib/utils";

export interface MessageItem {
  name: string;
  strength?: string;
  packSize?: string;
  quantity: number;
  price: number;
  requiresPrescription: boolean;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  notes?: string;
}

export function deliveryEstimate(subtotal: number): { amount: number; label: string } {
  if (!DELIVERY.configured) return { amount: 0, label: "To be confirmed on WhatsApp" };
  if (DELIVERY.freeAbove !== null && subtotal >= DELIVERY.freeAbove) return { amount: 0, label: "Free" };
  return { amount: DELIVERY.fee, label: formatINR(DELIVERY.fee) };
}

export function newReference() {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const rand = Array.from(crypto.getRandomValues(new Uint8Array(3)), (b) => b.toString(36).toUpperCase().padStart(2, "0")).join("").slice(0, 4);
  return `DE-${ymd}-${rand}`;
}

export function buildOrderMessage(items: MessageItem[], c: CustomerDetails, reference: string): string {
  const subtotal = items.reduce((t, i) => t + i.price * i.quantity, 0);
  const delivery = deliveryEstimate(subtotal);
  const lines: string[] = [];
  if (!LIVE_SALES) lines.push("[DEMO / TEST ENQUIRY - not a real order]", "");
  lines.push(`Hello ${SITE.name}, I would like to place a medicine order.`, "", `Order Reference: ${reference}`, "", "Order Items:");
  items.forEach((i, n) => {
    const detail = [i.strength && i.strength !== "—" ? i.strength : "", i.packSize].filter(Boolean).join(", ");
    lines.push(`${n + 1}. ${i.name}${detail ? ` (${detail})` : ""} - Quantity ${i.quantity} - ${formatINR(i.price * i.quantity)}${i.requiresPrescription ? " [Prescription required]" : ""}`);
  });
  lines.push("", `Subtotal: ${formatINR(subtotal)}`, `Delivery: ${delivery.label}`, `Total Estimated Amount: ${formatINR(subtotal + delivery.amount)}`);
  if (items.some((i) => i.requiresPrescription)) {
    lines.push("", "Note: My order includes prescription medicines. I will share a valid prescription through the channel your pharmacist confirms. I understand these items need pharmacist verification before supply.");
  }
  lines.push("", "Customer Details:", `Name: ${c.name}`, `Phone: ${c.phone}`, `Delivery Address: ${c.address}`, `City: ${c.city}`, `PIN Code: ${c.pincode}`);
  if (c.notes?.trim()) lines.push(`Instructions: ${c.notes.trim()}`);
  lines.push("", "Please confirm product availability and my order.");
  return lines.join("\n");
}

export function whatsappUrl(text: string) {
  return `https://wa.me/${WHATSAPP.number}?text=${encodeURIComponent(text)}`;
}

/** Pre-filled messages for non-order actions. */
export const MESSAGES = {
  general: `Hello ${SITE.name}, I have a question.`,
  enquiry: (productName: string) => `Hello ${SITE.name}, I would like to enquire about: ${productName}. Is it available?`,
  prescription: (productName: string) => `Hello ${SITE.name}, I would like to enquire about ${productName} (prescription medicine). Please let me know how to share my prescription securely.`,
  contact: `Hello ${SITE.name}, I would like to get in touch.`,
};

export function validateCustomer(c: CustomerDetails) {
  const errors: Partial<Record<keyof CustomerDetails, string>> = {};
  if (c.name.trim().length < 2) errors.name = "Enter your full name.";
  const digits = c.phone.replace(/\D/g, "");
  const local = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
  if (!/^[6-9]\d{9}$/.test(local)) errors.phone = "Enter a valid 10-digit Indian mobile number.";
  if (c.address.trim().length < 8) errors.address = "Enter your full delivery address.";
  if (c.city.trim().length < 2) errors.city = "Enter your city.";
  if (!/^[1-9]\d{5}$/.test(c.pincode.trim())) errors.pincode = "Enter a valid 6-digit PIN code.";
  return errors;
}
