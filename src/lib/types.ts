export type DosageForm =
  | "Tablet"
  | "Capsule"
  | "Syrup"
  | "Ointment"
  | "Gel"
  | "Drops"
  | "Spray"
  | "Sachet"
  | "Device"
  | "Supply";

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  imageUrl?: string | null;
  sortOrder: number;
  /** key into the icon map for categories without an image */
  icon: string;
}

export interface Brand {
  id: string;
  name: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  genericName: string;
  composition: string;
  brand: string;
  manufacturer: string;
  categoryId: string;
  strength: string;
  dosageForm: DosageForm;
  packSize: string;
  mrp: number;
  price: number;
  stock: number;
  lowStockThreshold: number;
  /** admin switch; independent of stock */
  available: boolean;
  requiresPrescription: boolean;
  description: string;
  storage: string;
  safetyInfo: string;
  imageUrl?: string | null;
  archived: boolean;
  /** only set when real popularity data exists; demo data leaves it undefined */
  popularity?: number;
  isDemo: boolean;
  featured: boolean;
}

export const ORDER_STAGES = [
  "order_received",
  "availability_confirmed",
  "order_preparing",
  "ready_for_dispatch",
  "handed_to_delivery",
  "completed",
] as const;
export type OrderStage = (typeof ORDER_STAGES)[number];
export type OrderStatus = OrderStage | "cancelled" | "on_hold";

export const STATUS_LABEL: Record<OrderStatus, string> = {
  order_received: "Order Received",
  availability_confirmed: "Availability Confirmed",
  order_preparing: "Order Preparing",
  ready_for_dispatch: "Ready for Dispatch",
  handed_to_delivery: "Handed to Delivery",
  completed: "Completed",
  cancelled: "Cancelled",
  on_hold: "On Hold",
};

export type PrescriptionStatus = "not_required" | "pending" | "verified" | "rejected";

export interface OrderItem {
  productId: string | null;
  name: string;
  quantity: number;
  unitPrice: number;
  requiresPrescription: boolean;
}

export interface StatusHistoryEntry {
  id: string;
  status: OrderStatus;
  at: string; // ISO
  by: string;
  note?: string;
}

export interface Order {
  id: string;
  reference: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  notes?: string;
  items: OrderItem[];
  total: number;
  createdAt: string;
  status: OrderStatus;
  /** the stage an on-hold order was in before being held */
  resumeStatus?: OrderStage;
  prescriptionStatus: PrescriptionStatus;
  history: StatusHistoryEntry[];
}

export type AdminRole = "admin" | "pharmacist" | "staff";
