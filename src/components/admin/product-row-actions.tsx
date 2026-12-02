"use client";
import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { archiveProductAction } from "@/app/admin/actions";

export function ArchiveButton({ id, archived, name }: { id: string; archived: boolean; name: string }) {
  const [pending, start] = useTransition();
  return (
    <Button size="sm" variant="ghost" disabled={pending} aria-label={`${archived ? "Restore" : "Archive"} ${name}`}
      onClick={() => { if (archived || confirm(`Archive “${name}”? It will be hidden from the store.`)) start(() => archiveProductAction(id, !archived)); }}>
      {archived ? "Restore" : "Archive"}
    </Button>
  );
}
