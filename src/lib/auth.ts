import "server-only";
import crypto from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { AdminRole } from "@/lib/types";

const COOKIE = "davaeasy_admin";
const MAX_AGE = 60 * 60 * 8; // 8 hours

export interface Session {
  email: string;
  role: AdminRole;
  exp: number;
}

function secret() {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 16) throw new Error("AUTH_SECRET (min 16 chars) is not configured.");
  return s;
}
const sign = (payload: string) => crypto.createHmac("sha256", secret()).update(payload).digest("base64url");

/** ADMIN_USERS="email:password:role,email2:password2:role2" */
function configuredUsers() {
  return (process.env.ADMIN_USERS ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => {
      const [email, password, role] = s.split(":");
      return { email: email?.toLowerCase(), password, role: (role as AdminRole) || "staff" };
    })
    .filter((u) => u.email && u.password);
}

export const adminConfigured = () => configuredUsers().length > 0 && !!process.env.AUTH_SECRET;

const safeEq = (a: string, b: string) => {
  const ha = crypto.createHash("sha256").update(a).digest();
  const hb = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
};

export function verifyCredentials(email: string, password: string): { email: string; role: AdminRole } | null {
  const u = configuredUsers().find((x) => x.email === email.trim().toLowerCase());
  // always compare to avoid timing differences between unknown user / wrong password
  const ok = safeEq(password, u?.password ?? crypto.randomBytes(8).toString("hex"));
  return u && ok ? { email: u.email!, role: u.role } : null;
}

export async function createSession(user: { email: string; role: AdminRole }) {
  const session: Session = { ...user, exp: Date.now() + MAX_AGE * 1000 };
  const payload = Buffer.from(JSON.stringify(session)).toString("base64url");
  (await cookies()).set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function destroySession() {
  (await cookies()).delete(COOKIE);
}

export async function getSession(): Promise<Session | null> {
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw || !process.env.AUTH_SECRET) return null;
  const [payload, sig] = raw.split(".");
  if (!payload || !sig || !safeEq(sig, sign(payload))) return null;
  try {
    const s = JSON.parse(Buffer.from(payload, "base64url").toString()) as Session;
    return s.exp > Date.now() ? s : null;
  } catch {
    return null;
  }
}

export async function requireSession(roles?: AdminRole[]): Promise<Session> {
  const s = await getSession();
  if (!s) redirect("/admin/login");
  if (roles && !roles.includes(s.role)) redirect("/admin?denied=1");
  return s;
}
