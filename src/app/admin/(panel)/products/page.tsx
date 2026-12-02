import Link from "next/link";
import { Plus } from "lucide-react";
import { requireSession } from "@/lib/auth";
import { listCategories, listProducts } from "@/lib/repository";
import { ArchiveButton } from "@/components/admin/product-row-actions";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { formatINR } from "@/lib/utils";

export const metadata = { title: "Products" };

export default async function ProductsAdmin() {
  const s = await requireSession();
  const [products, cats] = await Promise.all([listProducts({ includeArchived: true }), listCategories()]);
  const canEdit = s.role !== "pharmacist";
  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="font-display text-4xl text-brand-ink">Products</h1>{canEdit && <LinkButton href="/admin/products/new"><Plus className="h-4 w-4" />Add medicine</LinkButton>}</div>
      <div className="mt-6 overflow-x-auto rounded-3xl border border-line bg-white">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b border-line text-xs uppercase tracking-wider text-muted"><tr><th className="p-4">Product</th><th>Category</th><th>MRP</th><th>Price</th><th>Stock</th><th>Status</th><th /></tr></thead>
          <tbody className="divide-y divide-line">
            {products.map((p) => (
              <tr key={p.id} className={p.archived ? "opacity-50" : ""}>
                <td className="p-4"><Link href={`/admin/products/${p.id}`} className="font-semibold text-brand-ink hover:text-brand">{p.name}</Link><div className="text-xs text-muted">{p.brand}{p.isDemo && " · demo"}</div></td>
                <td>{cats.find((c) => c.id === p.categoryId)?.name}</td><td>{formatINR(p.mrp)}</td><td>{formatINR(p.price)}</td>
                <td className={p.stock <= p.lowStockThreshold ? "font-semibold text-danger" : ""}>{p.stock}</td>
                <td className="space-x-1">{p.archived ? <Badge tone="demo">Archived</Badge> : p.available && p.stock > 0 ? <Badge tone="success">Active</Badge> : <Badge tone="danger">Unavailable</Badge>}{p.requiresPrescription && <Badge tone="rx">Rx</Badge>}</td>
                <td className="pr-4 text-right">{canEdit && <ArchiveButton id={p.id} archived={p.archived} name={p.name} />}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
