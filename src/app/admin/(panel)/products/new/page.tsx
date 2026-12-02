import { requireSession } from "@/lib/auth";
import { listCategories } from "@/lib/repository";
import { ProductForm } from "@/components/admin/product-form";

export const metadata = { title: "Add medicine" };
export default async function NewProduct() {
  await requireSession(["admin", "staff"]);
  return <div className="mx-auto max-w-3xl"><h1 className="mb-8 font-display text-4xl text-brand-ink">Add medicine</h1><ProductForm categories={await listCategories()} /></div>;
}
