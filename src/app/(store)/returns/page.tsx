import type { Metadata } from "next";
import { PolicyPage } from "@/components/layout/policy-page";

export const metadata: Metadata = { title: "Returns & Cancellation Policy" };

export default function Page() {
  return <PolicyPage title="Returns & Cancellation Policy" intro="How cancellations and returns will work." sections={[
 { h: "Cancellations", p: ["You can ask to cancel an order on WhatsApp before it is handed to delivery. Orders already handed to delivery may not be cancellable."] },
 { h: "Returns", p: ["Medicines generally cannot be returned once supplied, except where permitted by law — for example a wrong, damaged or expired item. Contact us on WhatsApp promptly with your order reference."] },
 { h: "To be finalised", p: ["Detailed timelines and refund methods will be published once the seller arrangement is confirmed."] }
]} />;
}
