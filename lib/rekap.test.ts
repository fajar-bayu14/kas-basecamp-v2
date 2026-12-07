import test from "node:test";
import assert from "node:assert/strict";
import {
  hitungRekap,
  kelompokKategori,
  opsiKategoriPerJenis,
  transaksiPerJenis,
} from "./rekap.ts";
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

test("kelompokKategori menghitung porsi terhadap total jenisnya", () => {
  const rekap = hitungRekap(
    buatPayload([
      buatTransaksi({ id_transaksi: "T1", kategori: "KAS_BULANAN", nominal: 50000 }),
      buatTransaksi({ id_transaksi: "T2", kategori: "SETORAN_ANGGOTA", nominal: 50000 }),
    ]),
    "2026-12",
  );
  const kategori = kelompokKategori(rekap);
  assert.equal(kategori.length, 2);
  assert.equal(kategori[0].porsi, 0.5);
  assert.equal(kategori[1].porsi, 0.5);
});

test("kelompokKategori menangani kategori campuran masuk dan keluar", () => {
  const rekap = hitungRekap(
    buatPayload([
      buatTransaksi({ id_transaksi: "T1", kategori: "LAIN", nominal: 30000 }),
      buatTransaksi({
        id_transaksi: "T2",
        kategori: "LAIN",
        jenis: "KELUAR",
        nominal: 10000,
      }),
    ]),
    "2026-12",
  );
  const [lain] = kelompokKategori(rekap);
  assert.equal(lain.jumlah, 2);
  assert.equal(lain.totalMasuk, 30000);
  assert.equal(lain.totalKeluar, 10000);
  assert.equal(lain.total, 20000);
  assert.equal(lain.porsi, 1);
});

test("kelompokKategori mengembalikan kosong untuk bulan tanpa transaksi", () => {
  const rekap = hitungRekap(buatPayload([]), "2026-12");
  assert.deepEqual(kelompokKategori(rekap), []);
});

test("kelompokKategori tidak menghitung transaksi BATAL", () => {
  const rekap = hitungRekap(
    buatPayload([
      buatTransaksi({
        id_transaksi: "T1",
        kategori: "PENGELUARAN",
        jenis: "KELUAR",
        nominal: 100000,
        status: "BATAL",
      }),
    ]),
    "2026-12",
  );
  const [pengeluaran] = kelompokKategori(rekap);
  assert.equal(pengeluaran.jumlah, 1);
  assert.equal(pengeluaran.totalKeluar, 0);
  assert.equal(pengeluaran.total, 0);
});

test("transaksiPerJenis memisahkan MASUK dan KELUAR", () => {
  const rekap = hitungRekap(
    buatPayload([
      buatTransaksi({ id_transaksi: "T1", jenis: "MASUK", nominal: 50000 }),
      buatTransaksi({
        id_transaksi: "T2",
        jenis: "KELUAR",
        kategori: "PENGELUARAN",
        nominal: 30000,
      }),
    ]),
    "2026-12",
  );
  const hasil = transaksiPerJenis(rekap.transaksi);
  assert.equal(hasil.masuk.length, 1);
  assert.equal(hasil.keluar.length, 1);
  assert.equal(hasil.totalMasuk, 50000);
  assert.equal(hasil.totalKeluar, 30000);
});

test("transaksiPerJenis menyaring kategori masuk dan keluar secara terpisah", () => {
  const rekap = hitungRekap(
    buatPayload([
      buatTransaksi({
        id_transaksi: "T1",
        kategori: "KAS_BULANAN",
        nominal: 50000,
      }),
      buatTransaksi({
        id_transaksi: "T2",
        kategori: "SETORAN_ANGGOTA",
        nominal: 75000,
      }),
      buatTransaksi({
        id_transaksi: "T3",
        jenis: "KELUAR",
        kategori: "PENGELUARAN",
        nominal: 30000,
      }),
      buatTransaksi({
        id_transaksi: "T4",
        jenis: "KELUAR",
        kategori: "LAIN",
        nominal: 15000,
      }),
    ]),
    "2026-12",
  );
  const hasil = transaksiPerJenis(rekap.transaksi, {
    masuk: "KAS_BULANAN",
    keluar: "LAIN",
  });
  assert.equal(hasil.masuk.length, 1);
  assert.equal(hasil.masuk[0].transaksi.id_transaksi, "T1");
  assert.equal(hasil.totalMasuk, 50000);
  assert.equal(hasil.keluar.length, 1);
  assert.equal(hasil.keluar[0].transaksi.id_transaksi, "T4");
  assert.equal(hasil.totalKeluar, 15000);
});

test("transaksiPerJenis menyaring satu tabel tanpa mengosongkan tabel lain", () => {
  const rekap = hitungRekap(
    buatPayload([
      buatTransaksi({
        id_transaksi: "T1",
        kategori: "KAS_BULANAN",
        nominal: 50000,
      }),
      buatTransaksi({
        id_transaksi: "T2",
        jenis: "KELUAR",
        kategori: "PENGELUARAN",
        nominal: 30000,
      }),
    ]),
    "2026-12",
  );
  const hasil = transaksiPerJenis(rekap.transaksi, { masuk: "KAS_BULANAN" });
  assert.equal(hasil.masuk.length, 1);
  assert.equal(hasil.keluar.length, 1);
  assert.equal(hasil.totalKeluar, 30000);
});

test("opsiKategoriPerJenis memisahkan opsi kategori masuk dan keluar sesuai urutan", () => {
  const rekap = hitungRekap(
    buatPayload([
      buatTransaksi({ id_transaksi: "T1", kategori: "SETORAN_ANGGOTA" }),
      buatTransaksi({ id_transaksi: "T2", kategori: "KAS_BULANAN" }),
      buatTransaksi({
        id_transaksi: "T3",
        jenis: "KELUAR",
        kategori: "PENGELUARAN",
      }),
    ]),
    "2026-12",
  );
  assert.deepEqual(opsiKategoriPerJenis(rekap.transaksi), {
    masuk: ["KAS_BULANAN", "SETORAN_ANGGOTA"],
    keluar: ["PENGELUARAN"],
  });
});

test("transaksiPerJenis tidak menghitung BATAL di subtotal", () => {
  const rekap = hitungRekap(
    buatPayload([
      buatTransaksi({
        id_transaksi: "T1",
        jenis: "KELUAR",
        kategori: "PENGELUARAN",
        nominal: 100000,
        status: "BATAL",
      }),
    ]),
    "2026-12",
  );
  const hasil = transaksiPerJenis(rekap.transaksi);
  assert.equal(hasil.keluar.length, 1);
  assert.equal(hasil.totalKeluar, 0);
});

test("transaksiPerJenis mengembalikan kosong untuk daftar kosong", () => {
  assert.deepEqual(transaksiPerJenis([]), {
    masuk: [],
    keluar: [],
    totalMasuk: 0,
    totalKeluar: 0,
  });
});
