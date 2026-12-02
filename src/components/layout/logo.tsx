import Link from "next/link";
import { cn } from "@/lib/utils";

/** Temporary text wordmark until the final logo is ready. */
export function Logo({ className, light }: { className?: string; light?: boolean }) {
  return (
    <Link href="/" aria-label="davaeasy home" className={cn("inline-flex items-center gap-2", className)}>
      <span aria-hidden className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-brand text-white">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
      </span>
      <span className={cn("font-display text-[26px] leading-none tracking-tight", light ? "text-white" : "text-brand-ink")}>
        dava<span className={light ? "text-[#7be0b4]" : "text-brand"}>easy</span>
      </span>
    </Link>
  );
}
