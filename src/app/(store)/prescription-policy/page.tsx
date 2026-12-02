import type { Metadata } from "next";
import { PolicyPage } from "@/components/layout/policy-page";

export const metadata: Metadata = { title: "Prescription Policy" };

export default function Page() {
  return <PolicyPage title="Prescription Policy" intro="How prescription medicines are handled at davaeasy." sections={[
 { h: "Prescription is required", p: ["Products marked “Rx required” are prescription medicines. They are never confirmed automatically."] },
 { h: "Pharmacist verification", p: ["A registered pharmacist must verify a valid prescription before any prescription medicine is prepared or supplied. If the prescription is missing, invalid or unclear, we will not supply the medicine."] },
 { h: "Sharing your prescription", p: ["Share your prescription only through the secure channel our team confirms. Never publish it, and never include it in a URL or a public post."] },
 { h: "Restricted medicines", p: ["Certain medicines are restricted by law and will not be sold online. Selling of real medicines remains disabled until the required licences and pharmacist arrangements are verified."] }
]} />;
}
