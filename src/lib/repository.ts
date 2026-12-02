import "server-only";
import fs from "node:fs";
import path from "node:path";
import { DEMO_CATEGORIES, DEMO_PRODUCTS } from "@/lib/data/demo";
import { checkTransition, isStage } from "@/lib/order-flow";
import type { Category, Order, OrderItem, OrderStatus, PrescriptionStatus, Product, StatusHistoryEntry } from "@/lib/types";

/**
 * Data access layer.
 *
 * No Supabase credentials are configured, so this implementation keeps data in
 * memory seeded with DEMO data and persists changes to `.data/store.json`
 * (local development only — Vercel's filesystem is ephemeral).
 *
 * To move to Supabase, implement the same exported functions against the tables
 * in `supabase/schema.sql`; nothing outside this file needs to change.
 */
interface Store {
  products: Product[];
  categories: Category[];
  orders: Order[];
}

const DIR = process.env.DATA_DIR ?? path.join(process.cwd(), ".data");
const FILE = path.join(DIR, "store.json");

const g = globalThis as unknown as { __davaStore?: Store };

function load(): Store {
  if (g.__davaStore) return g.__davaStore;
  let store: Store | null = null;
  try {
    if (fs.existsSync(FILE)) store = JSON.parse(fs.readFileSync(FILE, "utf8")) as Store;
  } catch {
    store = null;
  }
  g.__davaStore = store ?? {
    products: structuredClone(DEMO_PRODUCTS),
    categories: structuredClone(DEMO_CATEGORIES),
    orders: [],
  };
  return g.__davaStore;
}

function persist() {
  try {
    fs.mkdirSync(DIR, { recursive: true });
    fs.writeFileSync(FILE, JSON.stringify(load(), null, 2));
  } catch {
    /* read-only filesystem: keep in-memory only */
  }
}

const uid = () => crypto.randomUUID();

/* ---------- Categories ---------- */
export async function listCategories(): Promise<Category[]> {
  return [...load().categories].sort((a, b) => a.sortOrder - b.sortOrder);
}
export async function getCategoryBySlug(slug: string) {
  return load().categories.find((c) => c.slug === slug) ?? null;
}
export async function saveCategory(input: Omit<Category, "id"> & { id?: string }) {
  const s = load();
  if (s.categories.some((c) => c.slug === input.slug && c.id !== input.id)) throw new Error("A category with this slug already exists.");
  if (input.id) {
    const i = s.categories.findIndex((c) => c.id === input.id);
    if (i === -1) throw new Error("Category not found.");
    s.categories[i] = { ...s.categories[i], ...input, id: input.id };
  } else {
    s.categories.push({ ...input, id: uid() });
  }
  persist();
}
export async function moveCategory(id: string, dir: -1 | 1) {
  const s = load();
  const sorted = [...s.categories].sort((a, b) => a.sortOrder - b.sortOrder);
  const i = sorted.findIndex((c) => c.id === id);
  const j = i + dir;
  if (i < 0 || j < 0 || j >= sorted.length) return;
  [sorted[i], sorted[j]] = [sorted[j], sorted[i]];
  sorted.forEach((c, idx) => (c.sortOrder = idx + 1));
  persist();
}
export async function deleteCategory(id: string) {
  const s = load();
  if (s.products.some((p) => p.categoryId === id && !p.archived)) throw new Error("Move or archive this category's products first.");
  s.categories = s.categories.filter((c) => c.id !== id);
  persist();
}

/* ---------- Products ---------- */
export async function listProducts(opts: { includeArchived?: boolean } = {}): Promise<Product[]> {
  const all = load().products;
  return (opts.includeArchived ? all : all.filter((p) => !p.archived)).map((p) => ({ ...p }));
}
export async function getProductBySlug(slug: string) {
  return load().products.find((p) => p.slug === slug && !p.archived) ?? null;
}
export async function getProductById(id: string) {
  return load().products.find((p) => p.id === id) ?? null;
}
export async function saveProduct(input: Omit<Product, "id" | "isDemo"> & { id?: string }) {
  const s = load();
  if (s.products.some((p) => p.slug === input.slug && p.id !== input.id)) throw new Error("A product with this name/slug already exists.");
  if (input.id) {
    const i = s.products.findIndex((p) => p.id === input.id);
    if (i === -1) throw new Error("Product not found.");
    s.products[i] = { ...s.products[i], ...input, id: input.id };
    persist();
    return s.products[i];
  }
  const p: Product = { ...input, id: uid(), isDemo: false };
  s.products.push(p);
  persist();
  return p;
}
export async function setProductArchived(id: string, archived: boolean) {
  const p = load().products.find((x) => x.id === id);
  if (p) {
    p.archived = archived;
    persist();
  }
}

/* ---------- Orders ---------- */
export async function listOrders(): Promise<Order[]> {
  return [...load().orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
export async function getOrder(id: string) {
  return load().orders.find((o) => o.id === id) ?? null;
}

export interface NewOrderInput {
  reference?: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  notes?: string;
  items: OrderItem[];
  by: string;
}

export function orderReference() {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  return `DE-${ymd}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

export async function createOrder(input: NewOrderInput): Promise<Order> {
  const s = load();
  const reference = (input.reference?.trim() || orderReference()).toUpperCase();
  if (s.orders.some((o) => o.reference === reference)) throw new Error(`Order reference ${reference} is already recorded.`);
  if (input.items.length === 0) throw new Error("Add at least one item.");
  const now = new Date().toISOString();
  const needsRx = input.items.some((i) => i.requiresPrescription);
  const order: Order = {
    id: uid(),
    reference,
    customerName: input.customerName,
    phone: input.phone,
    address: input.address,
    city: input.city,
    pincode: input.pincode,
    notes: input.notes,
    items: input.items,
    total: input.items.reduce((t, i) => t + i.unitPrice * i.quantity, 0),
    createdAt: now,
    status: "order_received",
    prescriptionStatus: needsRx ? "pending" : "not_required",
    history: [{ id: uid(), status: "order_received", at: now, by: input.by, note: "Order recorded from WhatsApp" }],
  };
  s.orders.push(order);
  persist();
  return order;
}

export async function changeOrderStatus(id: string, to: OrderStatus, by: string, note?: string): Promise<Order> {
  const o = load().orders.find((x) => x.id === id);
  if (!o) throw new Error("Order not found.");
  const check = checkTransition(o, to);
  if (!check.ok) throw new Error(check.reason);
  if (to === "on_hold" && isStage(o.status)) o.resumeStatus = o.status;
  const entry: StatusHistoryEntry = { id: uid(), status: to, at: new Date().toISOString(), by, note: note || undefined };
  o.status = to;
  o.history.push(entry);
  persist();
  return o;
}

export async function setPrescriptionStatus(id: string, status: PrescriptionStatus, by: string) {
  const o = load().orders.find((x) => x.id === id);
  if (!o) throw new Error("Order not found.");
  o.prescriptionStatus = status;
  o.history.push({ id: uid(), status: o.status, at: new Date().toISOString(), by, note: `Prescription marked ${status}` });
  persist();
}

/* ---------- Dashboard ---------- */
export async function getStats() {
  const { products, orders } = load();
  const live = products.filter((p) => !p.archived);
  const count = (...st: OrderStatus[]) => orders.filter((o) => st.includes(o.status)).length;
  return {
    totalProducts: live.length,
    activeProducts: live.filter((p) => p.available && p.stock > 0).length,
    lowStock: live.filter((p) => p.stock > 0 && p.stock <= p.lowStockThreshold),
    outOfStock: live.filter((p) => p.stock === 0).length,
    totalOrders: orders.length,
    newOrders: count("order_received"),
    pending: count("order_received", "availability_confirmed"),
    preparing: count("order_preparing"),
    ready: count("ready_for_dispatch", "handed_to_delivery"),
    completed: count("completed"),
    onHold: count("on_hold"),
    cancelled: count("cancelled"),
  };
}
