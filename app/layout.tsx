import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rekap Kas",
  description: "Transparansi pemasukan, pengeluaran, dan saldo kas organisasi.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-zinc-50 text-zinc-900">
        <header className="border-b border-zinc-200 bg-white">
          <nav className="mx-auto flex w-full max-w-5xl items-center gap-4 px-4 py-3">
            <span className="font-semibold">Kas Organisasi</span>
            <Link className="text-sm text-zinc-600 hover:text-zinc-900" href="/">
              Rekap
            </Link>
            <Link className="text-sm text-zinc-600 hover:text-zinc-900" href="/anggota">
              Anggota
            </Link>
          </nav>
        </header>
        <div className="flex-1">{children}</div>
        <footer className="border-t border-zinc-200 px-4 py-4 text-center text-xs text-zinc-500">
          Data kas diperbarui dari catatan bendahara.
        </footer>
      </body>
    </html>
  );
}
