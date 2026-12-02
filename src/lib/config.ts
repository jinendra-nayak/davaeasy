/** Central business configuration. Every contact detail in the app comes from here. */
export const SITE = {
  name: "davaeasy",
  tagline: "Your health essentials, delivered with care.",
  description:
    "Explore medicines, healthcare essentials and everyday wellness products. Find what you need and order conveniently through WhatsApp.",
  city: "Ahmedabad",
  state: "Gujarat",
  country: "India",
  serviceArea: "Ahmedabad, Gujarat",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export const WHATSAPP = {
  /** Display format */
  display: "+91 8200904080",
  /** wa.me format: country code + number, no plus or spaces */
  number: "918200904080",
  tel: "+918200904080",
} as const;

/**
 * Regulatory gate. Until the seller/pharmacy arrangement, licences and
 * pharmacist involvement are verified, the site runs in DEMO mode:
 * all catalogue data is demonstration data and order messages are marked as
 * test enquiries. Set NEXT_PUBLIC_LIVE_SALES=true ONLY after verification.
 */
export const LIVE_SALES = process.env.NEXT_PUBLIC_LIVE_SALES === "true";

/** Delivery charge configuration. Leave unset until the business defines it. */
const fee = process.env.NEXT_PUBLIC_DELIVERY_FEE;
const freeAbove = process.env.NEXT_PUBLIC_DELIVERY_FREE_ABOVE;
export const DELIVERY = {
  configured: fee !== undefined && fee !== "",
  fee: fee ? Number(fee) : 0,
  freeAbove: freeAbove ? Number(freeAbove) : null,
} as const;

export const MAX_QTY_PER_ITEM = 10;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/medicines", label: "Medicines" },
  { href: "/categories", label: "Healthcare Products" },
  { href: "/categories/vitamins-supplements", label: "Health & Wellness" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
] as const;
