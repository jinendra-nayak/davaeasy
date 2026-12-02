import Link from "next/link";
import { Plus } from "lucide-react";
import { requireSession } from "@/lib/auth";
import { listOrders } from "@/lib/repository";
import { RxBadge, StatusBadge } from "@/components/admin/status-badge";
import { LinkButton } from "@/components/ui/button";
import { formatINR } from "@/lib/utils";

export const metadata = { title: "Orders" };

export default async function OrdersAdmin({ searchParams }: PageProps<"/admin/orders">) {
  await requireSession();
  const status = (await searchParams).status;
  const all = await listOrders();
  const orders = typeof status === "string" ? all.filter((o) => o.status === status) : all;
  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="font-display text-4xl text-brand-ink">Orders</h1><LinkButton href="/admin/orders/new"><Plus className="h-4 w-4" />Record WhatsApp order</LinkButton></div>
      {orders.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-line bg-white p-12 text-center"><p className="font-display text-2xl text-brand-ink">No orders yet</p><p className="mt-2 text-sm text-muted">When a customer sends an order on WhatsApp, record it here to manage its execution.</p></div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-3xl border border-line bg-white">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-wider text-muted"><tr><th className="p-4">Reference</th><th>Customer</th><th>Items</th><th>Total</th><th>Date</th><th>Prescription</th><th>Status</th></tr></thead>
            <tbody className="divide-y divide-line">{orders.map((o) => (
              <tr key={o.id} className="hover:bg-mint/40">
                <td className="p-4"><Link href={`/admin/orders/${o.id}`} className="font-mono font-semibold text-brand hover:underline">{o.reference}</Link></td>
                <td>{o.customerName}<div className="text-xs text-muted">{o.city}</div></td><td>{o.items.reduce((n, i) => n + i.quantity, 0)}</td><td>{formatINR(o.total)}</td>
                <td className="whitespace-nowrap">{new Date(o.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</td>
                <td><RxBadge status={o.prescriptionStatus} /></td><td><StatusBadge status={o.status} /></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </div>
  );
}
