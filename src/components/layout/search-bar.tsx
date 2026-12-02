"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";

export function SearchBar({ className, onDone, autoFocus }: { className?: string; onDone?: () => void; autoFocus?: boolean }) {
  const router = useRouter();
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  function submit(e: FormEvent) {
    e.preventDefault();
    const term = q.trim();
    router.push(term ? `/medicines?q=${encodeURIComponent(term)}` : "/medicines");
    onDone?.();
  }
  return (
    <form onSubmit={submit} role="search" className={cn("relative", className)}>
      <label htmlFor="site-search" className="sr-only">Search medicines, brands or composition</label>
      <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
      <input
        id="site-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} autoFocus={autoFocus}
        placeholder="Search medicines, brands, composition…"
        className="h-11 w-full rounded-full border border-line bg-mint/60 pl-11 pr-4 text-sm placeholder:text-muted/80 transition focus:border-brand focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand/10"
      />
    </form>
  );
}
