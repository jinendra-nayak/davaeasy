"use server";
import fs from "node:fs/promises";
import path from "node:path";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { adminConfigured, createSession, destroySession, requireSession, verifyCredentials } from "@/lib/auth";
import * as repo from "@/lib/repository";
import { slugify } from "@/lib/utils";
import { ORDER_STAGES, type DosageForm, type OrderItem, type OrderStatus, type PrescriptionStatus } from "@/lib/types";

export type ActionState = { error?: string; ok?: string } | undefined;
const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const num = (f: FormData, k: string) => Number(str(f, k) || 0);

/* ---------- auth ---------- */
export async function login(_: ActionState, f: FormData): Promise<ActionState> {
  if (!adminConfigured()) return { error: "Admin access is not configured. Set AUTH_SECRET and ADMIN_USERS." };
  const user = verifyCredentials(str(f, "email"), String(f.get("password") ?? ""));
  if (!user) return { error: "Invalid email or password." };
  await createSession(user);
  redirect("/admin");
}
export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

/* ---------- images ---------- */
async function saveImage(file: FormDataEntryValue | null): Promise<string | null> {
  if (!(file instanceof File) || file.size === 0) return null;
  const ext = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp" }[file.type];
  if (!ext) throw new Error("Image must be PNG, JPG or WebP.");
  if (file.size > 2 * 1024 * 1024) throw new Error("Image must be under 2 MB.");
  const dir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(dir, { recursive: true });
  const name = `${crypto.randomUUID()}.${ext}`;
  await fs.writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  return `/uploads/${name}`;
}

/* ---------- products ---------- */
export async function saveProductAction(_: ActionState, f: FormData): Promise<ActionState> {
  await requireSession(["admin", "staff"]);
  try {
    const id = str(f, "id") || undefined;
    const name = str(f, "name");
    const mrp = num(f, "mrp"), price = num(f, "price"), stock = Math.floor(num(f, "stock"));
    if (!name) return { error: "Name is required." };
    if (!str(f, "categoryId")) return { error: "Choose a category." };
    if (!(mrp > 0) || !(price > 0)) return { error: "MRP and selling price must be greater than 0." };
    if (price > mrp) return { error: "Selling price cannot exceed MRP." };
    if (stock < 0) return { error: "Stock cannot be negative." };
    const existing = id ? await repo.getProductById(id) : null;
    const uploaded = await saveImage(f.get("image"));
    await repo.saveProduct({
      id,
      slug: existing?.slug ?? slugify(name),
      name,
      genericName: str(f, "genericName"),
      composition: str(f, "composition"),
      brand: str(f, "brand"),
      manufacturer: str(f, "manufacturer"),
      categoryId: str(f, "categoryId"),
      strength: str(f, "strength") || "—",
      dosageForm: (str(f, "dosageForm") || "Tablet") as DosageForm,
      packSize: str(f, "packSize"),
      mrp, price, stock,
      lowStockThreshold: Math.floor(num(f, "lowStockThreshold")) || 20,
      available: f.get("available") === "on",
      requiresPrescription: f.get("requiresPrescription") === "on",
      description: str(f, "description"),
      storage: str(f, "storage"),
      safetyInfo: str(f, "safetyInfo"),
      imageUrl: uploaded ?? existing?.imageUrl ?? null,
      archived: existing?.archived ?? false,
      featured: f.get("featured") === "on",
      popularity: existing?.popularity,
    });
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Could not save product." };
  }
  revalidatePath("/", "layout");
  redirect("/admin/products");
}
export async function archiveProductAction(id: string, archived: boolean) {
  await requireSession(["admin", "staff"]);
  await repo.setProductArchived(id, archived);
  revalidatePath("/", "layout");
}

/* ---------- categories ---------- */
export async function saveCategoryAction(_: ActionState, f: FormData): Promise<ActionState> {
  await requireSession(["admin"]);
  try {
    const id = str(f, "id") || undefined;
    const name = str(f, "name");
    if (!name) return { error: "Name is required." };
    const cats = await repo.listCategories();
    const existing = cats.find((c) => c.id === id);
    const uploaded = await saveImage(f.get("image"));
    await repo.saveCategory({
      id, name,
      slug: existing?.slug ?? slugify(name),
      description: str(f, "description"),
      icon: str(f, "icon") || "stethoscope",
      sortOrder: existing?.sortOrder ?? cats.length + 1,
      imageUrl: uploaded ?? existing?.imageUrl ?? null,
    });
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Could not save category." };
  }
  revalidatePath("/", "layout");
  return { ok: "Saved." };
}
export async function moveCategoryAction(id: string, dir: -1 | 1) {
  await requireSession(["admin"]);
  await repo.moveCategory(id, dir);
  revalidatePath("/", "layout");
}
export async function deleteCategoryAction(id: string): Promise<ActionState> {
  await requireSession(["admin"]);
  try { await repo.deleteCategory(id); } catch (e) { return { error: e instanceof Error ? e.message : "Failed." }; }
  revalidatePath("/", "layout");
}

/* ---------- orders ---------- */
export async function recordOrderAction(_: ActionState, f: FormData): Promise<ActionState> {
  const s = await requireSession();
  let id: string;
  try {
    const ids = f.getAll("productId").map(String);
    const qtys = f.getAll("qty").map((q) => Math.floor(Number(q)));
    const items: OrderItem[] = [];
    for (let i = 0; i < ids.length; i++) {
      if (!ids[i] || !(qtys[i] > 0)) continue;
      const p = await repo.getProductById(ids[i]);
      if (!p) continue;
      items.push({ productId: p.id, name: p.name, quantity: qtys[i], unitPrice: p.price, requiresPrescription: p.requiresPrescription });
    }
    if (items.length === 0) return { error: "Add at least one product with a quantity." };
    const phone = str(f, "phone").replace(/\D/g, "").slice(-10);
    if (!/^[6-9]\d{9}$/.test(phone)) return { error: "Enter a valid 10-digit mobile number." };
    if (!/^[1-9]\d{5}$/.test(str(f, "pincode"))) return { error: "Enter a valid 6-digit PIN code." };
    if (str(f, "customerName").length < 2 || str(f, "address").length < 5) return { error: "Customer name and address are required." };
    const o = await repo.createOrder({
      reference: str(f, "reference") || undefined,
      customerName: str(f, "customerName"), phone: `+91 ${phone}`, address: str(f, "address"),
      city: str(f, "city"), pincode: str(f, "pincode"), notes: str(f, "notes") || undefined, items, by: s.email,
    });
    id = o.id;
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Could not record order." };
  }
  revalidatePath("/admin", "layout");
  redirect(`/admin/orders/${id}`);
}

export async function changeStatusAction(orderId: string, to: OrderStatus, note?: string): Promise<ActionState> {
  const s = await requireSession();
  if (to !== "cancelled" && to !== "on_hold" && !(ORDER_STAGES as readonly string[]).includes(to)) return { error: "Invalid status." };
  try { await repo.changeOrderStatus(orderId, to, s.email, note); } catch (e) { return { error: e instanceof Error ? e.message : "Failed." }; }
  revalidatePath("/admin", "layout");
  return { ok: "Updated." };
}

export async function setPrescriptionAction(orderId: string, status: PrescriptionStatus): Promise<ActionState> {
  const s = await requireSession(["admin", "pharmacist"]);
  try { await repo.setPrescriptionStatus(orderId, status, s.email); } catch (e) { return { error: e instanceof Error ? e.message : "Failed." }; }
  revalidatePath("/admin", "layout");
  return { ok: "Updated." };
}
