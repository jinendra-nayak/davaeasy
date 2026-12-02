import { notFound } from "next/navigation";
import { requireSession } from "@/lib/auth";
import { getProductById, listCategories } from "@/lib/repository";
import { ProductForm } from "@/components/admin/product-form";

export const metadata = { title: "Edit medicine" };
export default async function EditProduct({ params }: PageProps<"/admin/products/[id]">) {
  await requireSession(["admin", "staff"]);
  const p = await getProductById((await params).id);
  if (!p) notFound();
  return <div className="mx-auto max-w-3xl"><h1 className="mb-8 font-display text-4xl text-brand-ink">Edit medicine</h1><ProductForm product={p} categories={await listCategories()} /></div>;
}
