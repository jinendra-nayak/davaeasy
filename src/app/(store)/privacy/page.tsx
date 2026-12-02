import type { Metadata } from "next";
import { PolicyPage } from "@/components/layout/policy-page";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Page() {
  return <PolicyPage title="Privacy Policy" intro="How davaeasy handles the information you share when ordering." sections={[
 { h: "What we collect", p: ["When you order, you give us your name, mobile number and delivery address through a WhatsApp message. We use it only to confirm and fulfil your order and to answer your questions."] },
 { h: "Prescriptions and health information", p: ["Never post prescriptions or health records in a public link. Share them only through the secure channel our team confirms during your order. We limit access to staff who need it for verification."] },
 { h: "Your bag", p: ["Your shopping bag is stored in your own browser so it survives a refresh. It is not sent to us until you choose to send a WhatsApp message."] },
 { h: "Your choices", p: ["You can ask us to correct or delete your order details by contacting us on WhatsApp. This policy will be finalised with legal advice, including the requirements of Indian data-protection law, before live sales begin."] }
]} />;
}
