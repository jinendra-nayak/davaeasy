"use client";
import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState, Suspense } from "react";
import { NAV_LINKS, WHATSAPP } from "@/lib/config";
import { Logo } from "@/components/layout/logo";
import { SearchBar } from "@/components/layout/search-bar";
import { MESSAGES, whatsappUrl } from "@/lib/whatsapp";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button type="button" aria-label="Open menu" className="flex h-11 w-11 items-center justify-center rounded-full border border-line lg:hidden"><Menu className="h-5 w-5" /></button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay fixed inset-0 z-50 bg-brand-ink/40 backdrop-blur-sm" />
        <Dialog.Content className="drawer-left fixed inset-y-0 left-0 z-50 flex w-[86%] max-w-sm flex-col bg-white p-5 shadow-2xl">
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <Dialog.Description className="sr-only">Site navigation</Dialog.Description>
          <div className="flex items-center justify-between">
            <Logo />
            <Dialog.Close className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-mint" aria-label="Close menu"><X className="h-5 w-5" /></Dialog.Close>
          </div>
          <Suspense><SearchBar className="mt-6" onDone={() => setOpen(false)} /></Suspense>
          <nav aria-label="Mobile" className="mt-6 flex flex-col">
            {NAV_LINKS.map((l) => (
              <Link key={l.label} href={l.href} onClick={() => setOpen(false)} className="border-b border-line py-3.5 font-display text-2xl text-brand-ink transition hover:text-brand">{l.label}</Link>
            ))}
          </nav>
          <a href={whatsappUrl(MESSAGES.general)} target="_blank" rel="noopener noreferrer" className="mt-auto rounded-2xl bg-mint p-4 text-sm">
            <span className="block text-muted">Questions? Chat with us</span>
            <span className="font-semibold text-brand-ink">{WHATSAPP.display} on WhatsApp</span>
          </a>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
