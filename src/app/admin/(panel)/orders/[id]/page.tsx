import Link from "next/link";
import { notFound } from "next/navigation";
import { requireSession } from "@/lib/auth";
import { getOrder } from "@/lib/repository";
import { DeliveryExecutionControl } from "@/components/admin/delivery-execution-control";
import { PrescriptionControl } from "@/components/admin/prescription-control";
import { StatusBadge } from "@/components/admin/status-badge";
import { formatINR } from "@/lib/utils";
import { STATUS_LABEL } from "@/lib/types";

export const metadata = { title: "Order" };

export default async function OrderDetail({ params }: PageProps<"/admin/orders/[id]">) {
  const s = await requireSession();
  const o = await getOrder((await params).id);
  if (!o) notFound();
  const fmt = (d: string) => new Date(d).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <Link href="/admin/orders" className="text-sm text-muted hover:text-brand">← All orders</Link>
      <div className="flex flex-wrap items-center gap-3"><h1 className="font-mono text-3xl font-semibold text-brand-ink">{o.reference}</h1><StatusBadge status={o.status} /></div>
      <DeliveryExecutionControl order={o} />
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border border-line bg-white p-6">
          <h2 className="mb-3 font-display text-xl text-brand-ink">Customer</h2>
          <dl className="space-y-1.5 text-sm">
            <div><dt className="inline text-muted">Name: </dt><dd className="inline font-medium">{o.customerName}</dd></div>
            <div><dt className="inline text-muted">Phone: </dt><dd className="inline font-medium">{o.phone}</dd></div>
            <div><dt className="inline text-muted">Address: </dt><dd className="inline font-medium">{o.address}, {o.city} {o.pincode}</dd></div>
            {o.notes && <div><dt className="inline text-muted">Notes: </dt><dd className="inline">{o.notes}</dd></div>}
            <div><dt className="inline text-muted">Recorded: </dt><dd className="inline">{fmt(o.createdAt)}</dd></div>
          </dl>
        </section>
        <section className="rounded-3xl border border-line bg-white p-6">
          <h2 className="mb-3 font-display text-xl text-brand-ink">Prescription</h2>
          <PrescriptionControl orderId={o.id} status={o.prescriptionStatus} canVerify={s.role === "admin" || s.role === "pharmacist"} />
        </section>
      </div>
      <section className="rounded-3xl border border-line bg-white p-6">
        <h2 className="mb-3 font-display text-xl text-brand-ink">Items</h2>
        <table className="w-full text-sm"><thead className="text-left text-xs uppercase text-muted"><tr><th className="py-2">Product</th><th>Qty</th><th>Unit</th><th className="text-right">Amount</th></tr></thead>
          <tbody className="divide-y divide-line">{o.items.map((i, n) => <tr key={n}><td className="py-2.5">{i.name}{i.requiresPrescription && <span className="ml-2 text-xs text-amber-700">Rx</span>}</td><td>{i.quantity}</td><td>{formatINR(i.unitPrice)}</td><td className="text-right font-medium">{formatINR(i.unitPrice * i.quantity)}</td></tr>)}</tbody>
          <tfoot><tr><td colSpan={3} className="pt-3 text-right font-semibold">Total</td><td className="pt-3 text-right text-base font-bold text-brand-ink">{formatINR(o.total)}</td></tr></tfoot></table>
      </section>
      <section className="rounded-3xl border border-line bg-white p-6" aria-labelledby="hist">
        <h2 id="hist" className="mb-4 font-display text-xl text-brand-ink">Activity history</h2>
        <ol className="space-y-4 border-l-2 border-line pl-5">{[...o.history].reverse().map((h) => (
          <li key={h.id} className="relative"><span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full bg-brand" aria-hidden />
            <p className="text-sm font-semibold text-brand-ink">{STATUS_LABEL[h.status]}{h.note && <span className="font-normal text-muted"> — {h.note}</span>}</p>
            <p className="text-xs text-muted">{fmt(h.at)} · {h.by}</p></li>
        ))}</ol>
      </section>
    </div>
  );
}
