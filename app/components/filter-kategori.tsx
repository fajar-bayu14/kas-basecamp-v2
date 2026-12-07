"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import type { ChangeEvent } from "react";
import { labelKategori } from "@/lib/label";
import { hrefRekap } from "@/lib/params";

interface Props {
  bulan: string;
  arah: "masuk" | "keluar";
  kategori: string | null;
  kategoriLain: string | null;
  opsiKategori: string[];
  label: string;
}

export function FilterKategori({
  bulan,
  arah,
  kategori,
  kategoriLain,
  opsiKategori,
  label,
}: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  if (opsiKategori.length === 0) return null;

  function gantiKategori(event: ChangeEvent<HTMLSelectElement>) {
    const nilai = event.target.value || null;
    const filter =
      arah === "masuk"
        ? { masuk: nilai, keluar: kategoriLain }
        : { masuk: kategoriLain, keluar: nilai };
    startTransition(() => router.push(hrefRekap(bulan, filter)));
  }

  return (
    <select
      aria-label={`Filter kategori ${label}`}
      aria-busy={pending}
      value={kategori ?? ""}
      onChange={gantiKategori}
      className="rounded-lg border border-line bg-canvas px-2.5 py-1.5 text-xs font-medium text-ink"
    >
      <option value="">Semua kategori</option>
      {opsiKategori.map((item) => (
        <option key={item} value={item}>
          {labelKategori(item)}
        </option>
      ))}
    </select>
  );
}
