import Link from "next/link";
import { AlertTriangle, Boxes, CheckCircle2, ClipboardList, Hourglass, Inbox, PackageCheck, PackageOpen, PackageSearch } from "lucide-react";
import { getStats, listOrders } from "@/lib/repository";
import { requireSession } from "@/lib/auth";
import { StatusBadge } from "@/components/admin/status-badge";
import { formatINR } from "@/lib/utils";

export default async function AdminDashboard({ searchParams }: PageProps<"/admin">) {
  await requireSession();
  const denied = (await searchParams).denied;
  const [s, orders] = await Promise.all([getStats(), listOrders()]);
  const cards = [
    { l: "Total products", v: s.totalProducts, i: Boxes }, { l: "Active products", v: s.activeProducts, i: PackageSearch },
    { l: "Order enquiries", v: s.totalOrders, i: ClipboardList }, { l: "New WhatsApp orders", v: s.newOrders, i: Inbox },
    { l: "Pending confirmation", v: s.pending, i: Hourglass }, { l: "Being prepared", v: s.preparing, i: PackageOpen },
    { l: "Ready / with delivery", v: s.ready, i: PackageCheck }, { l: "Completed", v: s.completed, i: CheckCircle2 },
    { l: "Low-stock products", v: s.lowStock.length, i: AlertTriangle },
  ];
  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="font-display text-4xl text-brand-ink">Overview</h1>
      {denied && <p role="alert" className="mt-4 rounded-xl bg-orange-50 p-3 text-sm text-danger">Your role doesn’t have access to that page.</p>}
      <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
        {cards.map(({ l, v, i: I }) => (
          <li key={l} className="rounded-3xl border border-line bg-white p-5 shadow-soft">
            <I className="h-5 w-5 text-brand" aria-hidden /><p className="mt-3 font-display text-4xl text-brand-ink">{v}</p><p className="text-sm text-muted">{l}</p>
          </li>
        ))}
      </ul>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border border-line bg-white p-6">
          <div className="mb-4 flex items-center justify-between"><h2 className="font-display text-xl text-brand-ink">Recent orders</h2><Link href="/admin/orders" className="text-sm text-brand hover:underline">View all</Link></div>
          {orders.length === 0 ? <p className="text-sm text-muted">No orders recorded yet. <Link href="/admin/orders/new" className="text-brand underline">Record one</Link>.</p> : (
            <ul className="divide-y divide-line">{orders.slice(0, 5).map((o) => (
              <li key={o.id}><Link href={`/admin/orders/${o.id}`} className="flex items-center justify-between gap-3 py-3 hover:text-brand"><span><span className="block font-mono text-sm font-semibold">{o.reference}</span><span className="text-xs text-muted">{o.customerName} · {formatINR(o.total)}</span></span><StatusBadge status={o.status} /></Link></li>
            ))}</ul>
          )}
        </section>
        <section className="rounded-3xl border border-line bg-white p-6">
          <h2 className="mb-4 font-display text-xl text-brand-ink">Low stock</h2>
          {s.lowStock.length === 0 ? <p className="text-sm text-muted">No products are low on stock.</p> : (
            <ul className="divide-y divide-line">{s.lowStock.map((p) => (
              <li key={p.id}><Link href={`/admin/products/${p.id}`} className="flex justify-between py-3 text-sm hover:text-brand"><span>{p.name}</span><span className="font-semibold text-danger">{p.stock} left</span></Link></li>
            ))}</ul>
          )}
          {s.outOfStock > 0 && <p className="mt-3 text-xs text-muted">{s.outOfStock} product(s) out of stock.</p>}
        </section>
      </div>
      <p className="mt-8 text-xs text-muted">Orders listed here are recorded manually from WhatsApp conversations. Data shown is demo data until a database is connected.</p>
    </div>
  );
}
