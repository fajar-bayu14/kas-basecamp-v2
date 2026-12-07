import test from "node:test";
import assert from "node:assert/strict";
import { bulanSekarang, bulanValid, geserBulan, parseBulan } from "./bulan.ts";

test("bulanValid mengembalikan null untuk input tidak valid", () => {
  assert.equal(bulanValid("2026-12"), "2026-12");
  assert.equal(bulanValid("2026-13"), null);
  assert.equal(bulanValid(undefined), null);
});

test("parseBulan menerima format valid", () => {
  assert.equal(parseBulan("2026-12"), "2026-12");
});

test("parseBulan mengabaikan input tidak valid", () => {
  const sekarang = new Date(2026, 11, 7);
  assert.equal(parseBulan("2026-13", sekarang), "2026-12");
  assert.equal(parseBulan(undefined, sekarang), "2026-12");
  assert.equal(parseBulan("bukan-bulan", sekarang), "2026-12");
});

test("parseBulan memakai nilai pertama dari array", () => {
  assert.equal(parseBulan(["2026-05", "2026-06"]), "2026-05");
});

test("geserBulan melewati batas tahun", () => {
  assert.equal(geserBulan("2026-01", -1), "2025-12");
  assert.equal(geserBulan("2026-12", 1), "2027-01");
});

test("bulanSekarang memformat bulan dua digit", () => {
  assert.equal(bulanSekarang(new Date(2026, 0, 5)), "2026-01");
});
