import Link from "next/link";
import { Suspense } from "react";
import { NAV_LINKS } from "@/lib/config";
import { Logo } from "@/components/layout/logo";
import { SearchBar } from "@/components/layout/search-bar";
import { BagButton } from "@/components/layout/bag-button";
import { MobileNav } from "@/components/layout/mobile-nav";
import { DemoBanner } from "@/components/layout/demo-banner";
import { Container } from "@/components/ui/container";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/85 backdrop-blur-xl">
      <DemoBanner />
      <Container className="flex h-[68px] items-center gap-3 lg:gap-6">
        <MobileNav />
        <Logo className="mr-auto lg:mr-0" />
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <Link key={l.label} href={l.href} className="rounded-full px-3 py-2 text-sm font-medium text-foreground/80 transition hover:bg-mint hover:text-brand-ink">{l.label}</Link>
          ))}
        </nav>
        <div className="hidden flex-1 lg:block lg:max-w-xs xl:max-w-sm lg:ml-auto"><Suspense><SearchBar /></Suspense></div>
        <BagButton />
      </Container>
    </header>
  );
}
