import test from "node:test";
import assert from "node:assert/strict";
import { parseKategori, hrefRekap } from "./params.ts";

test("parseKategori mengembalikan kategori valid", () => {
  assert.equal(parseKategori("KAS_BULANAN"), "KAS_BULANAN");
  assert.equal(parseKategori("  PENGELUARAN  "), "PENGELUARAN");
});

test("parseKategori mengembalikan null untuk input kosong", () => {
  assert.equal(parseKategori(undefined), null);
  assert.equal(parseKategori(""), null);
  assert.equal(parseKategori("   "), null);
});

test("parseKategori memakai nilai pertama dari array", () => {
  assert.equal(parseKategori(["LAIN", "PENGELUARAN"]), "LAIN");
  assert.equal(parseKategori([]), null);
});

test("hrefRekap menyusun URL dengan dan tanpa filter per jenis", () => {
  assert.equal(
    hrefRekap("2026-12", { masuk: "KAS_BULANAN" }),
    "/?bulan=2026-12&masuk=KAS_BULANAN",
  );
  assert.equal(
    hrefRekap("2026-12", { masuk: "KAS_BULANAN", keluar: "PENGELUARAN" }),
    "/?bulan=2026-12&masuk=KAS_BULANAN&keluar=PENGELUARAN",
  );
  assert.equal(hrefRekap("2026-12"), "/?bulan=2026-12");
  assert.equal(
    hrefRekap("2026-12", { keluar: "LAIN & CO" }),
    "/?bulan=2026-12&keluar=LAIN+%26+CO",
  );
});
