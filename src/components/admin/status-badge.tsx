import { Badge } from "@/components/ui/badge";
import { STATUS_LABEL, type OrderStatus, type PrescriptionStatus } from "@/lib/types";

export function StatusBadge({ status }: { status: OrderStatus }) {
  const tone = status === "cancelled" ? "danger" : status === "on_hold" ? "rx" : status === "completed" ? "success" : "neutral";
  return <Badge tone={tone}>{STATUS_LABEL[status]}</Badge>;
}
const RX: Record<PrescriptionStatus, string> = { not_required: "Not required", pending: "Pending verification", verified: "Verified", rejected: "Rejected" };
export function RxBadge({ status }: { status: PrescriptionStatus }) {
  return <Badge tone={status === "verified" ? "success" : status === "not_required" ? "demo" : status === "rejected" ? "danger" : "rx"}>{RX[status]}</Badge>;
}
export const RX_LABEL = RX;
