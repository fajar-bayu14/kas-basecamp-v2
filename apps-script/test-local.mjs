import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const kode = readFileSync(new URL("./Code.gs", import.meta.url), "utf8");

const HEADER_ANGGOTA = [
  "id_anggota",
  "nama",
  "nomor_hp",
  "status",
  "tanggal_gabung",
  "catatan",
];
const HEADER_TRANSAKSI = [
  "id_transaksi",
  "tanggal",
  "jenis",
  "nominal",
  "id_anggota",
  "kategori",
  "keterangan",
  "periode",
  "status",
];

function buatContext(data) {
  const context = {
    SpreadsheetApp: {
      getActiveSpreadsheet() {
        return {
          getSheetByName(nama) {
            const values = data[nama];
            if (!values) return null;
            return {
              getDataRange() {
                return { getValues: () => values };
              },
            };
          },
        };
      },
    },
    Utilities: {
      formatDate(nilai, _zona, format) {
        const iso = nilai.toISOString();
        return format === "yyyy-MM" ? iso.slice(0, 7) : iso.slice(0, 10);
      },
    },
    ContentService: {
      MimeType: { JSON: "application/json" },
      createTextOutput(teks) {
        return {
          teks,
          setMimeType() {
            return this;
          },
        };
      },
    },
    Logger: { log() {} },
    Date,
    Number,
    String,
    Object,
  };

  vm.createContext(context);
  vm.runInContext(kode, context);
  return context;
}

const context = buatContext({
  Anggota: [
    HEADER_ANGGOTA,
    [
      "AGT-001",
      "Budi",
      "08123456789",
      "AKTIF",
      new Date("2025-01-15T00:00:00Z"),
      "",
    ],
    ["AGT-002", "Sari", "", "", null, "anggota baru"],
  ],
  Transaksi: [
    HEADER_TRANSAKSI,
    [
      "TRX-1",
      new Date("2026-12-05T00:00:00Z"),
      "MASUK",
      50000,
      "AGT-001",
      "KAS_BULANAN",
      "Iuran Desember",
      new Date("2026-12-01T00:00:00Z"),
      "AKTIF",
    ],
    ["TRX-2", "2026-12-10", "KELUAR", "150000", null, "", "", "", ""],
  ],
});

const hasil = context.bacaData();

assert.equal(hasil.anggota.length, 2);
assert.equal(hasil.transaksi.length, 2);

assert.equal("nomor_hp" in hasil.anggota[0], false);
assert.equal(hasil.anggota[0].tanggal_gabung, "2025-01-15");
assert.equal(hasil.anggota[1].status, "AKTIF");

assert.equal(hasil.transaksi[0].nominal, 50000);
assert.equal(hasil.transaksi[0].tanggal, "2026-12-05");
assert.equal(hasil.transaksi[0].periode, "2026-12");
assert.equal(hasil.transaksi[1].nominal, 150000);
assert.equal(hasil.transaksi[1].kategori, "LAIN");
assert.equal(hasil.transaksi[1].status, "AKTIF");
assert.equal(hasil.transaksi[1].id_anggota, null);

const rusak = buatContext({
  Anggota: [
    ["id", "nama", "nomor_hp", "status", "tanggal_gabung", "catatan"],
    ["AGT-001", "Budi", "0812", "AKTIF", null, ""],
  ],
  Transaksi: [HEADER_TRANSAKSI],
});

assert.throws(
  () => rusak.bacaData(),
  /tidak punya header: id_anggota/,
);

console.log("OK: transformasi Apps Script valid");
