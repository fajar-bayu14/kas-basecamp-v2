"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import type { ChangeEvent } from "react";
import { hrefRekap } from "@/lib/params";

interface Props {
  bulan: string;
}

export function FilterBar({ bulan }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function gantiBulan(event: ChangeEvent<HTMLInputElement>) {
    const nilai = event.target.value;
    if (!nilai) return;
    startTransition(() => router.push(hrefRekap(nilai)));
  }

  return (
    <div className="flex flex-wrap items-end gap-3" aria-busy={pending}>
      <label className="flex flex-col gap-1 text-xs font-medium text-muted">
        Bulan
        <input
          type="month"
          value={bulan}
          onChange={gantiBulan}
          className="rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink"
        />
      </label>
      <Link
        href="/"
        className="rounded-lg px-2 py-2 text-sm font-medium text-primary-text hover:underline"
      >
        Reset filter
      </Link>
    </div>
  );
}
