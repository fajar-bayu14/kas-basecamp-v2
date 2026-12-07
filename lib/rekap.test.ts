import test from "node:test";
import assert from "node:assert/strict";
import { hitungRekap } from "./rekap.ts";
import type { KasPayload, Transaksi } from "./types.ts";

function buatTransaksi(
  ubahan: Partial<Transaksi> & Pick<Transaksi, "id_transaksi">,
): Transaksi {
  return {
    tanggal: "2026-12-01",
    jenis: "MASUK",
    nominal: 50000,
    id_anggota: null,
    kategori: "LAIN",
    keterangan: null,
    periode: null,
    status: "AKTIF",
    ...ubahan,
  };
}

function buatPayload(daftar: Transaksi[]): KasPayload {
  return {
    generated_at: null,
    anggota: [
      {
        id_anggota: "AGT-001",
        nama: "Budi",
        status: "AKTIF",
        tanggal_gabung: null,
        catatan: null,
      },
    ],
    transaksi: daftar,
  };
}

test("iuran dihitung pada bulan periode, bukan bulan tanggal", () => {
  const daftar = [
    buatTransaksi({
      id_transaksi: "T1",
      tanggal: "2026-01-05",
      kategori: "KAS_BULANAN",
      periode: "2025-12",
    }),
  ];
  assert.equal(hitungRekap(buatPayload(daftar), "2025-12").pemasukan, 50000);
  assert.equal(hitungRekap(buatPayload(daftar), "2026-01").pemasukan, 0);
});

test("transaksi BATAL tidak memengaruhi total tetapi tetap terdaftar", () => {
  const rekap = hitungRekap(
    buatPayload([
      buatTransaksi({
        id_transaksi: "T1",
        jenis: "KELUAR",
        kategori: "PENGELUARAN",
        status: "BATAL",
      }),
    ]),
    "2026-12",
  );
  assert.equal(rekap.pengeluaran, 0);
  assert.equal(rekap.saldoAkhir, 0);
  assert.equal(rekap.transaksi.length, 1);
});

test("bulan kosong memakai saldo awal kumulatif", () => {
  const rekap = hitungRekap(
    buatPayload([
      buatTransaksi({
        id_transaksi: "T1",
        tanggal: "2026-01-01",
        nominal: 500000,
        kategori: "SALDO_AWAL",
      }),
      buatTransaksi({
        id_transaksi: "T2",
        tanggal: "2026-12-10",
        nominal: 150000,
        jenis: "KELUAR",
        kategori: "PENGELUARAN",
      }),
    ]),
    "2026-11",
  );
  assert.equal(rekap.pemasukan, 0);
  assert.equal(rekap.pengeluaran, 0);
  assert.equal(rekap.saldoAwal, 500000);
  assert.equal(rekap.saldoAkhir, 500000);
});

test("pengeluaran tanpa anggota tidak error dan tanpa nama", () => {
  const rekap = hitungRekap(
    buatPayload([
      buatTransaksi({
        id_transaksi: "T1",
        jenis: "KELUAR",
        kategori: "PENGELUARAN",
        nominal: 150000,
      }),
    ]),
    "2026-12",
  );
  assert.equal(rekap.pengeluaran, 150000);
  assert.equal(rekap.transaksi[0].namaAnggota, null);
});
