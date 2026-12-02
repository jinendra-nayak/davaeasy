"use client";
import * as Dialog from "@radix-ui/react-dialog";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Ban, Check, CheckCheck, ClipboardCheck, Inbox, PackageCheck, PackageOpen, Pause, Play, Truck, type LucideIcon } from "lucide-react";
import { changeStatusAction } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/field";
import { checkTransition, isStage } from "@/lib/order-flow";
import { cn } from "@/lib/utils";
import { ORDER_STAGES, STATUS_LABEL, type Order, type OrderStage, type OrderStatus } from "@/lib/types";

const ICONS: Record<OrderStage, LucideIcon> = {
  order_received: Inbox, availability_confirmed: ClipboardCheck, order_preparing: PackageOpen,
  ready_for_dispatch: PackageCheck, handed_to_delivery: Truck, completed: CheckCheck,
};

/** Internal execution control only — not customer-facing tracking. */
export function DeliveryExecutionControl({ order, canAct = true }: { order: Order; canAct?: boolean }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState("");
  const [confirm, setConfirm] = useState<null | "cancelled" | "on_hold">(null);
  const [note, setNote] = useState("");

  const effective: OrderStage = isStage(order.status) ? order.status : order.resumeStatus ?? "order_received";
  const activeIdx = ORDER_STAGES.indexOf(effective);
  const terminal = order.status === "cancelled" || order.status === "completed";
  const held = order.status === "on_hold";
  const progress = (activeIdx / (ORDER_STAGES.length - 1)) * 100;

  function go(to: OrderStatus, n?: string) {
    setError("");
    start(async () => {
      const r = await changeStatusAction(order.id, to, n);
      if (r?.error) setError(r.error);
      else router.refresh();
    });
  }

  return (
    <section aria-labelledby="dec" className="rounded-3xl border border-line bg-white p-5 shadow-soft sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="dec" className="font-display text-2xl text-brand-ink">Delivery execution</h2>
          <p className="text-xs text-muted">Internal control. Customers do not see this.</p>
        </div>
        <span className={cn("rounded-full px-3 py-1.5 text-xs font-semibold", order.status === "cancelled" ? "bg-orange-50 text-danger" : held ? "bg-amber-50 text-amber-800" : "bg-mint text-brand-ink")} role="status">
          Current: {STATUS_LABEL[order.status]}
        </span>
      </div>

      <div className="mt-8 overflow-x-auto pb-2 no-scrollbar">
        <ol className="relative flex min-w-[640px] justify-between" aria-label="Order stages">
          <div className="absolute left-[8.33%] right-[8.33%] top-6 h-1 rounded-full bg-line" aria-hidden />
          <motion.div aria-hidden className={cn("absolute left-[8.33%] top-6 h-1 rounded-full", order.status === "cancelled" ? "bg-danger/40" : held ? "bg-amber-400" : "bg-brand")}
            initial={false} animate={{ width: `${progress * 0.8334}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }} />
          {ORDER_STAGES.map((stage, i) => {
            const Icon = ICONS[stage];
            const done = i < activeIdx || (stage === "completed" && order.status === "completed");
            const current = i === activeIdx;
            const check = checkTransition(order, stage);
            const disabled = !canAct || pending || !check.ok;
            return (
              <li key={stage} className="relative z-10 flex w-1/6 flex-col items-center text-center">
                <button type="button" disabled={disabled && !current} aria-current={current ? "step" : undefined} onClick={() => !current && !disabled && go(stage)}
                  title={current ? "Current stage" : check.ok ? `Move to ${STATUS_LABEL[stage]}` : check.reason}
                  className={cn("flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all duration-300",
                    done && "border-brand bg-brand text-white",
                    current && !terminal && !held && "scale-110 border-brand bg-white text-brand ring-4 ring-brand/15",
                    current && order.status === "completed" && "border-brand bg-brand text-white",
                    current && held && "border-amber-400 bg-amber-50 text-amber-700 ring-4 ring-amber-100",
                    current && order.status === "cancelled" && "border-danger/40 bg-orange-50 text-danger/70",
                    !done && !current && "border-line bg-white text-muted",
                    !done && !current && check.ok && !disabled && "hover:border-brand hover:text-brand",
                    disabled && !current && "cursor-not-allowed opacity-60")}>
                  {done ? <Check className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                </button>
                <span className={cn("mt-3 px-1 text-xs font-medium leading-tight", current ? "text-brand-ink" : done ? "text-brand" : "text-muted")}>{STATUS_LABEL[stage]}</span>
              </li>
            );
          })}
        </ol>
      </div>

      {error && <p role="alert" className="mt-4 rounded-xl bg-orange-50 p-3 text-sm text-danger">{error}</p>}

      {canAct && !terminal && (
        <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-5">
          {held ? (
            <Button size="sm" disabled={pending} onClick={() => go(order.resumeStatus ?? "order_received")}><Play className="h-4 w-4" />Resume at {STATUS_LABEL[order.resumeStatus ?? "order_received"]}</Button>
          ) : (
            <Button size="sm" variant="outline" disabled={pending} onClick={() => setConfirm("on_hold")}><Pause className="h-4 w-4" />Put on hold</Button>
          )}
          <Button size="sm" variant="danger" disabled={pending} onClick={() => setConfirm("cancelled")}><Ban className="h-4 w-4" />Cancel order</Button>
        </div>
      )}

      <Dialog.Root open={!!confirm} onOpenChange={(o) => { if (!o) { setConfirm(null); setNote(""); } }}>
        <Dialog.Portal>
          <Dialog.Overlay className="overlay fixed inset-0 z-50 bg-brand-ink/40 backdrop-blur-sm" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[92%] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-white p-6 shadow-2xl">
            <Dialog.Title className="font-display text-2xl text-brand-ink">{confirm === "cancelled" ? "Cancel this order?" : "Put order on hold?"}</Dialog.Title>
            <Dialog.Description className="mt-2 text-sm text-muted">
              {confirm === "cancelled" ? `Order ${order.reference} will be marked Cancelled. This cannot be undone.` : "You can resume the order later at its current stage."}
            </Dialog.Description>
            <label htmlFor="note" className="mt-4 block text-sm font-medium">Reason (optional)</label>
            <Textarea id="note" value={note} onChange={(e) => setNote(e.target.value)} rows={2} className="mt-1.5" />
            <div className="mt-5 flex justify-end gap-3">
              <Dialog.Close asChild><Button variant="outline" size="sm">Keep order</Button></Dialog.Close>
              <Button size="sm" variant={confirm === "cancelled" ? "danger" : "primary"} onClick={() => { const c = confirm!; setConfirm(null); go(c, note); setNote(""); }}>
                {confirm === "cancelled" ? "Yes, cancel order" : "Put on hold"}
              </Button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
