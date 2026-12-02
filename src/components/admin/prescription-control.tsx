"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { setPrescriptionAction } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { RxBadge } from "@/components/admin/status-badge";
import type { PrescriptionStatus } from "@/lib/types";

export function PrescriptionControl({ orderId, status, canVerify }: { orderId: string; status: PrescriptionStatus; canVerify: boolean }) {
  const [pending, start] = useTransition();
  const [err, setErr] = useState("");
  const router = useRouter();
  const set = (s: PrescriptionStatus) => start(async () => { const r = await setPrescriptionAction(orderId, s); if (r?.error) setErr(r.error); else router.refresh(); });
  return (
    <div>
      <div className="flex items-center gap-3"><RxBadge status={status} /></div>
      {status !== "not_required" && (canVerify ? (
        <div className="mt-3 flex gap-2">
          <Button size="sm" disabled={pending || status === "verified"} onClick={() => set("verified")}>Mark verified</Button>
          <Button size="sm" variant="outline" disabled={pending || status === "rejected"} onClick={() => set("rejected")}>Reject</Button>
        </div>
      ) : <p className="mt-2 text-xs text-muted">Only a pharmacist or admin can verify prescriptions.</p>)}
      {err && <p role="alert" className="mt-2 text-xs text-danger">{err}</p>}
      <p className="mt-3 text-xs text-muted">Do not store prescription images in public URLs. Verify against the original received through your secure channel.</p>
    </div>
  );
}
