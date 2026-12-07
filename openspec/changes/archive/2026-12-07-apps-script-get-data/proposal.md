# Proposal

## Why

Web rekap saat ini hanya bisa memakai `data/mock.json`; belum ada sumber data nyata. Supaya simulasi lokal benar-benar membaca spreadsheet, perlu endpoint JSON read-only dari Google Apps Script yang mengikuti kontrak `lib/parse.ts`.

## What Changes

- Tambah project Apps Script **container-bound** dengan `doGet` yang mengembalikan JSON `{ generated_at, anggota, transaksi }`.
- Baca sheet `Anggota` dan `Transaksi` berdasarkan nama header; normalisasi tanggal, periode, nominal, jenis, dan status.
- `nomor_hp` tidak pernah dikirim ke respons.
- Endpoint publik read-only (deploy "Anyone"), tanpa token.
- Sertakan `appsscript.json`, `Code.gs`, dan README berisi langkah deploy + simulasi lokal.

## Capabilities

### New Capabilities

- `kas-data-api`: endpoint JSON read-only dari spreadsheet kas untuk konsumsi web.

### Modified Capabilities

<!-- Tidak ada. -->

## Impact

- **File baru**: `apps-script/Code.gs`, `apps-script/appsscript.json`, `apps-script/README.md`.
- **Web**: cukup mengisi `APPS_SCRIPT_URL`; tidak ada perubahan kode.
- **Tidak berubah**: bot Telegram, skema sheet, dan aturan rekap di web.
