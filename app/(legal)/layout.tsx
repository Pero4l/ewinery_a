import Link from "next/link";
import { Wine } from "lucide-react";

// Public pages (no login): privacy policy and any future legal pages.
export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="relative overflow-hidden bg-sidebar text-sidebar-foreground">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 -right-32 h-80 w-80 rounded-full bg-gold-500/15 blur-3xl"
        />
        <div className="relative mx-auto flex max-w-4xl items-center gap-3 px-6 py-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-gradient shadow-lg shadow-gold-500/20">
            <Wine className="h-4 w-4 text-gold-900" />
          </div>
          <span className="font-display text-xl font-semibold tracking-tight text-white">
            eWinery
          </span>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t">
        <div className="mx-auto flex max-w-4xl flex-col gap-2 px-6 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} eWinery. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-foreground">
              Privacy Policy
            </Link>
            <Link href="/delete-account" className="hover:text-foreground">
              Delete account
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
