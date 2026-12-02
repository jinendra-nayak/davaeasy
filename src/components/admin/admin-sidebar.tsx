"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, LayoutDashboard, LogOut, Package, ShoppingBasket, Tags } from "lucide-react";
import { logout } from "@/app/admin/actions";
import { Logo } from "@/components/layout/logo";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBasket },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/categories", label: "Categories", icon: Tags },
];

export function AdminSidebar({ email, role }: { email: string; role: string }) {
  const path = usePathname();
  return (
    <aside className="flex flex-col border-b border-line bg-white lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:border-b-0 lg:border-r">
      <div className="flex items-center justify-between px-5 py-4 lg:block lg:py-6"><Logo /><span className="mt-1 hidden text-[11px] font-semibold uppercase tracking-widest text-muted lg:block">Admin</span></div>
      <nav aria-label="Admin" className="flex gap-1 overflow-x-auto px-3 pb-3 no-scrollbar lg:flex-1 lg:flex-col lg:pb-0">
        {links.map(({ href, label, icon: I, exact }) => {
          const active = exact ? path === href : path.startsWith(href);
          return (
            <Link key={href} href={href} aria-current={active ? "page" : undefined}
              className={cn("flex items-center gap-2.5 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-sm font-medium transition", active ? "bg-brand text-white" : "text-foreground/75 hover:bg-mint")}>
              <I className="h-4 w-4" />{label}
            </Link>
          );
        })}
        <Link href="/" target="_blank" className="flex items-center gap-2.5 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-sm font-medium text-muted hover:bg-mint"><ExternalLink className="h-4 w-4" />View store</Link>
      </nav>
      <div className="hidden border-t border-line p-4 lg:block">
        <p className="truncate text-sm font-medium">{email}</p>
        <p className="mb-3 text-xs capitalize text-muted">{role}</p>
        <form action={logout}><button className="flex items-center gap-2 text-sm text-muted hover:text-danger"><LogOut className="h-4 w-4" />Sign out</button></form>
      </div>
    </aside>
  );
}
