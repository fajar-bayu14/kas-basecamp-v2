import test from "node:test";
import assert from "node:assert/strict";
import { parsePayload } from "./parse.ts";

const anggotaValid = {
  id_anggota: "AGT-001",
  nama: "Budi",
  status: "AKTIF",
  tanggal_gabung: "2025-01-15",
  catatan: null,
};

const transaksiValid = {
  id_transaksi: "TRX-1",
  tanggal: "2026-12-01",
  jenis: "MASUK",
  nominal: 50000,
  id_anggota: "AGT-001",
  kategori: "KAS_BULANAN",
  keterangan: null,
  periode: "2026-12",
  status: "AKTIF",
};

test("parsePayload menerima payload valid", () => {
  const hasil = parsePayload({
    generated_at: null,
    anggota: [anggotaValid],
    transaksi: [transaksiValid],
  });
  assert.equal(hasil.anggota.length, 1);
  assert.equal(hasil.transaksi[0].nominal, 50000);
});

test("parsePayload menolak payload tanpa field transaksi", () => {
  assert.throws(() => parsePayload({ anggota: [] }), /transaksi/);
});

test("parsePayload menolak nominal berupa teks", () => {
  assert.throws(
    () =>
      parsePayload({
        anggota: [],
        transaksi: [{ ...transaksiValid, nominal: "50000" }],
      }),
    /nominal/,
  );
});

test("mapper anggota membuang nomor_hp", () => {
  const hasil = parsePayload({
    generated_at: null,
    anggota: [{ ...anggotaValid, nomor_hp: "08123456789" }],
    transaksi: [],
  });
  assert.deepEqual(Object.keys(hasil.anggota[0]).sort(), [
    "catatan",
    "id_anggota",
    "nama",
    "status",
    "tanggal_gabung",
  ]);
  assert.equal("nomor_hp" in hasil.anggota[0], false);
});
