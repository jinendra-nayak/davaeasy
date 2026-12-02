import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]";
const variants = {
  primary: "bg-brand text-white shadow-soft hover:bg-brand-dark hover:shadow-lift",
  secondary: "bg-mint text-brand-ink hover:bg-mint-2",
  outline: "border border-line bg-white text-foreground hover:border-brand hover:text-brand",
  ghost: "text-foreground hover:bg-mint",
  whatsapp: "bg-[#25D366] text-[#073b1c] hover:bg-[#1fbd5a] shadow-soft",
  danger: "bg-danger text-white hover:bg-red-800",
} as const;
const sizes = { sm: "h-9 px-4 text-sm", md: "h-11 px-6 text-sm", lg: "h-13 px-8 text-base", icon: "h-10 w-10" } as const;

type Common = { variant?: keyof typeof variants; size?: keyof typeof sizes };

export function buttonClass({ variant = "primary", size = "md" }: Common = {}, className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

export function Button({ variant, size, className, type = "button", ...props }: Common & ComponentProps<"button">) {
  return <button type={type} className={buttonClass({ variant, size }, className)} {...props} />;
}

export function LinkButton({ variant, size, className, ...props }: Common & ComponentProps<typeof Link>) {
  return <Link className={buttonClass({ variant, size }, className)} {...props} />;
}
