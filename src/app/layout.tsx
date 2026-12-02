import type { Metadata, Viewport } from "next";
import { Fraunces, Geist } from "next/font/google";
import "./globals.css";
import { BagProvider } from "@/lib/cart/cart-store";
import { SITE } from "@/lib/config";

const sans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const display = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], display: "swap", axes: ["opsz"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} — Medicines & healthcare essentials in ${SITE.city}`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  openGraph: { siteName: SITE.name, type: "website", locale: "en_IN" },
  applicationName: SITE.name,
};
export const viewport: Viewport = { themeColor: "#0b7a55", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${sans.variable} ${display.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <BagProvider>{children}</BagProvider>
      </body>
    </html>
  );
}
