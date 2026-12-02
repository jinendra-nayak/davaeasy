import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

const tones = {
  neutral: "bg-mint text-brand-ink",
  rx: "bg-amber-50 text-amber-800 ring-1 ring-amber-200",
  danger: "bg-orange-50 text-danger ring-1 ring-orange-200",
  success: "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200",
  demo: "bg-slate-100 text-slate-600",
} as const;

export function Badge({ tone = "neutral", className, ...p }: { tone?: keyof typeof tones } & ComponentProps<"span">) {
  return <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold leading-none", tones[tone], className)} {...p} />;
}
