import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rekap Kas",
  description: "Transparansi pemasukan, pengeluaran, dan saldo kas organisasi.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-canvas text-ink">
        <header className="border-b border-line bg-surface">
          <nav className="mx-auto flex w-full max-w-5xl items-center gap-4 px-4 py-3">
            <span className="font-semibold">Kas Organisasi</span>
            <Link className="text-sm text-muted hover:text-ink" href="/">
              Rekap
            </Link>
            <Link className="text-sm text-muted hover:text-ink" href="/anggota">
              Anggota
            </Link>
          </nav>
        </header>
        <div className="flex-1">{children}</div>
        <footer className="border-t border-line px-4 py-4 text-center text-xs text-muted">
          Data kas diperbarui dari catatan bendahara.
        </footer>
      </body>
    </html>
  );
}
