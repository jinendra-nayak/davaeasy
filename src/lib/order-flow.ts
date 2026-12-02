import { ORDER_STAGES, type Order, type OrderStage, type OrderStatus } from "@/lib/types";

export const isStage = (s: OrderStatus): s is OrderStage => (ORDER_STAGES as readonly string[]).includes(s);

export interface TransitionCheck {
  ok: boolean;
  reason?: string;
}

/**
 * Permitted moves:
 *  - forward exactly one stage, or back exactly one stage (to correct a mistake)
 *  - On Hold / Cancelled from any non-final state
 *  - Resume from On Hold only to the stage it was held at
 *  - Completed and Cancelled are final
 *  - Prescription orders cannot enter "Order Preparing" or later until a
 *    pharmacist/admin has marked the prescription as verified.
 */
export function checkTransition(order: Order, to: OrderStatus): TransitionCheck {
  const from = order.status;
  if (from === to) return { ok: false, reason: "Order is already at this stage." };
  if (from === "cancelled") return { ok: false, reason: "Cancelled orders cannot be changed." };
  if (from === "completed") return { ok: false, reason: "Completed orders cannot be changed." };

  if (to === "cancelled" || to === "on_hold") return { ok: true };

  if (from === "on_hold") {
    if (to !== (order.resumeStatus ?? "order_received"))
      return { ok: false, reason: "A held order can only be resumed at the stage it was held." };
    return { ok: true };
  }

  if (!isStage(from) || !isStage(to)) return { ok: false, reason: "Invalid transition." };
  const diff = ORDER_STAGES.indexOf(to) - ORDER_STAGES.indexOf(from);
  if (Math.abs(diff) !== 1) return { ok: false, reason: "Move one stage at a time." };

  const needsRx = order.items.some((i) => i.requiresPrescription);
  if (diff === 1 && needsRx && ORDER_STAGES.indexOf(to) >= ORDER_STAGES.indexOf("order_preparing") && order.prescriptionStatus !== "verified")
    return { ok: false, reason: "Prescription must be verified by a pharmacist before preparing this order." };

  return { ok: true };
}
