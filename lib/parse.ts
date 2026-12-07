import type { Anggota, KasPayload, Transaksi } from "./types";

function isRecord(nilai: unknown): nilai is Record<string, unknown> {
  return typeof nilai === "object" && nilai !== null && !Array.isArray(nilai);
}

function wajibTeks(nilai: unknown, field: string): string {
  if (typeof nilai !== "string" || nilai.trim() === "") {
    throw new Error(`Field ${field} harus teks tidak kosong`);
  }
  return nilai;
}

function teksAtauNull(nilai: unknown): string | null {
  return typeof nilai === "string" && nilai !== "" ? nilai : null;
}

function wajibAngka(nilai: unknown, field: string): number {
  if (typeof nilai !== "number" || !Number.isFinite(nilai)) {
    throw new Error(`Field ${field} harus angka`);
  }
  return nilai;
}

// Sengaja tidak membaca nomor_hp agar data pribadi tidak pernah masuk ke web.
export function mapAnggota(input: unknown): Anggota {
  if (!isRecord(input)) throw new Error("Data anggota tidak valid");
  return {
    id_anggota: wajibTeks(input.id_anggota, "id_anggota"),
    nama: wajibTeks(input.nama, "nama"),
    status: wajibTeks(input.status, "status"),
    tanggal_gabung: teksAtauNull(input.tanggal_gabung),
    catatan: teksAtauNull(input.catatan),
  };
}

export function mapTransaksi(input: unknown): Transaksi {
  if (!isRecord(input)) throw new Error("Data transaksi tidak valid");
  const jenis = wajibTeks(input.jenis, "jenis");
  if (jenis !== "MASUK" && jenis !== "KELUAR") {
    throw new Error(`Field jenis tidak dikenal: ${jenis}`);
  }
  return {
    id_transaksi: wajibTeks(input.id_transaksi, "id_transaksi"),
    tanggal: wajibTeks(input.tanggal, "tanggal"),
    jenis,
    nominal: wajibAngka(input.nominal, "nominal"),
    id_anggota: teksAtauNull(input.id_anggota),
    kategori: wajibTeks(input.kategori, "kategori"),
    keterangan: teksAtauNull(input.keterangan),
    periode: teksAtauNull(input.periode),
    status: wajibTeks(input.status, "status"),
  };
}

export function parsePayload(input: unknown): KasPayload {
  if (!isRecord(input)) throw new Error("Respons bukan objek");
  if (!Array.isArray(input.anggota)) throw new Error("Field anggota harus array");
  if (!Array.isArray(input.transaksi)) throw new Error("Field transaksi harus array");
  return {
    generated_at: teksAtauNull(input.generated_at),
    anggota: input.anggota.map(mapAnggota),
    transaksi: input.transaksi.map(mapTransaksi),
  };
}
