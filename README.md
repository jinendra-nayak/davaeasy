# davaeasy

Premium online pharmacy storefront for Ahmedabad, Gujarat. Customers browse, fill a bag and **order via WhatsApp** (+91 8200904080). Staff manage products, record WhatsApp orders and drive internal delivery execution from `/admin`.

> **Demo mode.** The seller/pharmacy arrangement is undecided. All products, prices, stock and brands are **fictional demo data**, order messages are prefixed `[DEMO / TEST ENQUIRY]`, and policy pages are marked draft. Nothing here is verified real-world inventory, and no licence or pharmacist details are claimed.

## Stack
Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS 4 · Radix Dialog · Framer Motion · Lucide.
UI is hand-built in shadcn style and takes visual cues from 21st.dev product-card and hero patterns (no 21st.dev code is bundled).

## Run
```bash
npm install
cp .env.example .env.local   # then edit
npm run dev                  # http://localhost:3000
```
Admin: `/admin` — dev logins are in `.env.local` (`ADMIN_USERS`, format `email:password:role`).

## Customer flow
Add to Bag → bag drawer (persisted in `localStorage`) → `/checkout` (customer details, validated) → `wa.me/918200904080?text=…` opens in a new tab. The UI never says an order is confirmed; it says the message is ready and the team will confirm. The bag is kept so the customer can retry.

Prescription (Rx) items are labelled everywhere, are never auto-approved, and the message carries a prescription note. Quantities are capped at `min(stock, 10)`; unavailable products can't be added.

## Admin
| Role | Access |
|---|---|
| admin | everything |
| pharmacist | orders, verify prescriptions, view products |
| staff | orders, products (not categories, not prescription verification) |

- **Delivery Execution Control** (`/admin/orders/[id]`): Received → Availability Confirmed → Preparing → Ready for Dispatch → Handed to Delivery → Completed, plus On Hold / Cancelled (with confirmation). One stage at a time, timestamped history, and Rx orders can't move to *Preparing* until a pharmacist/admin verifies the prescription. Rules live in `src/lib/order-flow.ts`. This is internal only — no customer tracking, GPS or courier integrations.
- Orders are **recorded manually** from WhatsApp conversations.

## Data layer / Supabase
`src/lib/repository.ts` is the only file that touches data. Today it's in-memory demo data persisted to `.data/store.json` (local dev only; Vercel's filesystem is ephemeral). To go live, reimplement its exported functions with `@supabase/supabase-js` against `supabase/schema.sql` (RLS on, no public access to customer/order/prescription tables) and move image uploads (`saveImage` in `src/app/admin/actions.ts`, currently `public/uploads`) to Supabase Storage. Prescription files must go in a **private** bucket.

## Before real medicine sales (not done — needs the business)
Keep `NEXT_PUBLIC_LIVE_SALES=false` until all of this is verified with a qualified adviser: seller/pharmacy licensing, registered pharmacist involvement, prescription verification process, restricted-medicine rules, personal-data protection, consumer e-commerce obligations, accurate labelling/pricing. Replace the draft policy pages, the temporary text wordmark, and the demo catalogue.

## Not included (by design)
Payment gateway, customer-facing delivery tracking, GPS/courier integrations.
