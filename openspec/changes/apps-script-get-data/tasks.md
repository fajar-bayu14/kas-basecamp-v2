# Tasks

## 1. Kode Apps Script

- [x] 1.1 Tulis `apps-script/Code.gs` (`doGet`, baca tabel per header, normalisasi, error JSON) dan `apps-script/appsscript.json`; pastikan syntax lolos lewat `vm.Script` dan `node apps-script/test-local.mjs` lolos
- [x] 1.2 Tulis `apps-script/README.md` berisi langkah tempel, `testGetData`, deploy "Anyone", URL `/exec`, dan env `APPS_SCRIPT_URL`; pastikan perintah `curl` di README bisa dijalankan apa adanya

## 2. Verifikasi

- [ ] 2.1 Deploy web app dan `curl` URL `/exec`; pastikan JSON memuat `generated_at`, `anggota`, `transaksi`, `nominal` berupa angka, dan tidak ada `nomor_hp`
- [ ] 2.2 Set `APPS_SCRIPT_URL` lalu jalankan `npm run dev`; pastikan halaman rekap menampilkan data dari spreadsheet, bukan mock

## Workflow follow-up

- Arsipkan change setelah deploy dan simulasi lokal terbukti.
