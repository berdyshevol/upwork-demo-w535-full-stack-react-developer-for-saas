import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "PulseAudit — SaaS Health Audit Dashboard",
  description:
    "Severity-ranked audit of bugs, performance issues and tech debt in a SaaS codebase, each with a concrete before/after fix.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <Link href="/" className="flex items-center gap-2">
              <span
                aria-hidden
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-sm font-bold text-emerald-400"
              >
                ⌁
              </span>
              <span className="text-base font-semibold tracking-tight">
                PulseAudit
                <span className="ml-2 hidden text-sm font-normal text-slate-500 sm:inline">
                  SaaS health audit
                </span>
              </span>
            </Link>
            <nav className="flex items-center gap-1 text-sm font-medium">
              <Link
                href="/"
                className="rounded-md px-3 py-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              >
                Dashboard
              </Link>
              <Link
                href="/about"
                className="rounded-md px-3 py-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              >
                About
              </Link>
            </nav>
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
          {children}
        </main>

        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-4 text-xs text-slate-500 sm:px-6">
            Demo prototype — audit findings are seeded from a mock SaaS
            codebase (`acme-billing`). No real repository is scanned.
          </div>
        </footer>
      </body>
    </html>
  );
}
