import { requireSession } from "@/lib/auth";
import { listProducts } from "@/lib/repository";
import { RecordOrderForm } from "@/components/admin/record-order-form";

export const metadata = { title: "Record order" };
export default async function NewOrder() {
  await requireSession();
  return <div className="mx-auto max-w-3xl"><h1 className="font-display text-4xl text-brand-ink">Record WhatsApp order</h1><p className="mb-8 mt-2 text-sm text-muted">Copy the details from the customer’s WhatsApp message.</p><RecordOrderForm products={(await listProducts()).filter((p) => !p.archived)} /></div>;
}
