import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Guardian Onboarding - Demo",
  description: "Frontend simple para el punto Plus",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <header className="border-b bg-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
            <Link href="/" className="font-semibold tracking-tight">
              Guardian Onboarding
            </Link>

            <nav className="flex gap-2">
              <Link
                href="/login"
                className="rounded-lg px-3 py-2 text-sm hover:bg-slate-100"
              >
                Login
              </Link>
              <Link
                href="/products"
                className="rounded-lg px-3 py-2 text-sm hover:bg-slate-100"
              >
                Products
              </Link>
              <Link
                href="/onboarding"
                className="rounded-lg px-3 py-2 text-sm hover:bg-slate-100"
              >
                Onboarding
              </Link>
            </nav>
          </div>
        </header>

        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
