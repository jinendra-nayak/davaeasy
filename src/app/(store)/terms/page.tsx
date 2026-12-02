import type { Metadata } from "next";
import { PolicyPage } from "@/components/layout/policy-page";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function Page() {
  return <PolicyPage title="Terms & Conditions" intro="The terms that apply when you use davaeasy." sections={[
 { h: "Orders are requests", p: ["Sending an order message on WhatsApp is a request, not a confirmed order. An order is confirmed only when our team replies and confirms availability and the amount."] },
 { h: "Pricing and availability", p: ["Prices, MRP and availability shown on the site may change. Estimated totals exclude any delivery charge that is not shown. Final amounts are confirmed on WhatsApp."] },
 { h: "Prescription medicines", p: ["Prescription medicines are supplied only against a valid prescription verified by a pharmacist, and only where permitted by law."] },
 { h: "Demo content", p: ["Until live sales are enabled, all products, prices and stock on this site are demonstration data and orders are test enquiries."] }
]} />;
}
