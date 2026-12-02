"use client";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function QuantitySelector({ value, max, onChange, size = "md", label }: { value: number; max: number; onChange: (n: number) => void; size?: "sm" | "md"; label: string }) {
  const btn = cn("flex items-center justify-center rounded-full text-brand-ink transition-colors hover:bg-mint-2 disabled:opacity-35 disabled:hover:bg-transparent", size === "sm" ? "h-7 w-7" : "h-9 w-9");
  return (
    <div role="group" aria-label={`Quantity for ${label}`} className="inline-flex items-center rounded-full border border-line bg-white p-0.5">
      <button type="button" className={btn} onClick={() => onChange(value - 1)} aria-label={value <= 1 ? `Remove ${label}` : `Decrease quantity of ${label}`}>
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className={cn("text-center text-sm font-semibold tabular-nums", size === "sm" ? "w-7" : "w-9")} aria-live="polite">{value}</span>
      <button type="button" className={btn} disabled={value >= max} onClick={() => onChange(value + 1)} aria-label={`Increase quantity of ${label}`}>
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
