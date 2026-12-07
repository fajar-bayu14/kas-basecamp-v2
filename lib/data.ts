import { cacheLife } from "next/cache";
import mock from "@/data/mock.json";
import { bulanSekarang } from "./bulan.ts";
import { parsePayload } from "./parse.ts";
import type { KasPayload } from "./types";

export type KasResult =
  | { ok: true; data: KasPayload }
  | { ok: false; error: string };

export async function bulanBerjalan(): Promise<string> {
  "use cache";
  cacheLife("minutes");
  return bulanSekarang();
}

export async function getKasData(): Promise<KasResult> {
  "use cache";
  cacheLife("minutes");

  const url = process.env.APPS_SCRIPT_URL;

  if (!url) {
    try {
      return { ok: true, data: parsePayload(mock) };
    } catch {
      return { ok: false, error: "Data contoh tidak valid." };
    }
  }

  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) {
      return { ok: false, error: `Endpoint data mengembalikan status ${res.status}.` };
    }
    return { ok: true, data: parsePayload(await res.json()) };
  } catch {
    return {
      ok: false,
      error: "Tidak dapat mengambil data kas. Coba muat ulang beberapa saat lagi.",
    };
  }
}
