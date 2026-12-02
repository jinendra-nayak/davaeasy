import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { requireSession } from "@/lib/auth";

export default async function PanelLayout({ children }: LayoutProps<"/admin">) {
  const s = await requireSession();
  return (
    <div className="lg:flex">
      <AdminSidebar email={s.email} role={s.role} />
      <main className="min-w-0 flex-1 p-4 sm:p-8">{children}</main>
    </div>
  );
}
