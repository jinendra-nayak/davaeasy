import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import { Logo } from "@/components/layout/logo";
import { adminConfigured, getSession } from "@/lib/auth";

export default async function LoginPage() {
  if (await getSession()) redirect("/admin");
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-sm rounded-3xl border border-line bg-white p-8 shadow-soft">
        <Logo /><h1 className="mt-6 font-display text-3xl text-brand-ink">Admin sign in</h1>
        <p className="mb-6 mt-1 text-sm text-muted">Authorised staff only.</p>
        {!adminConfigured() && <p className="mb-4 rounded-xl bg-amber-50 p-3 text-xs text-amber-900">Admin access is not configured. Set AUTH_SECRET and ADMIN_USERS in your environment.</p>}
        <LoginForm />
      </div>
    </main>
  );
}
