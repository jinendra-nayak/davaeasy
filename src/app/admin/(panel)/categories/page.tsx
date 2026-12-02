import { requireSession } from "@/lib/auth";
import { listCategories } from "@/lib/repository";
import { CategoryManager } from "@/components/admin/category-manager";

export const metadata = { title: "Categories" };
export default async function CategoriesAdmin() {
  await requireSession(["admin"]);
  return <div className="mx-auto max-w-3xl"><h1 className="mb-8 font-display text-4xl text-brand-ink">Categories</h1><CategoryManager categories={await listCategories()} /></div>;
}
