# Proposal

## Why

Kas organisasi dikelola lewat bot Telegram dan disimpan di Google Sheets, tetapi belum ada tampilan yang bisa diakses anggota. Transparansi anggaran masih bergantung pada laporan manual, dan satu-satunya cara melihat data adalah membuka spreadsheet langsung — yang tidak boleh dibuka ke publik.

## What Changes

- Menambah aplikasi web **Next.js** (App Router, deploy ke Vercel) yang menampilkan rekap kas: ringkasan bulanan, daftar transaksi, dan daftar anggota.
- Web mengambil data dari **endpoint JSON Google Apps Script** (`doGet`), bukan langsung dari spreadsheet.
- Kontrak JSON mengikuti skema tabel yang sudah disepakati:
  - `Anggota`: `id_anggota`, `nama`, `status`, `tanggal_gabung`, `catatan`
  - `Transaksi`: `id_transaksi`, `tanggal`, `jenis`, `nominal`, `id_anggota`, `kategori`, `keterangan`, `periode`, `status`
- `nomor_hp` **tidak pernah** dikirim ke web publik.
- Rekap bulanan memakai `periode` untuk transaksi `KAS_BULANAN` dan bulan dari `tanggal` untuk transaksi lain; transaksi berstatus `BATAL` tidak dihitung.
- Halaman bersifat **read-only**: tidak ada form input, tidak ada penulisan ke Sheets.
- Web dibangun terhadap **data mock** yang mengikuti kontrak JSON, sehingga tidak menunggu endpoint Apps Script selesai. Penggantian ke endpoint asli hanya mengganti URL.

## Capabilities

### New Capabilities

- `kas-rekap`: tampilan publik rekap kas — ringkasan pemasukan/pengeluaran/saldo per bulan, daftar transaksi yang bisa difilter per bulan, dan daftar anggota tanpa data pribadi.

### Modified Capabilities

<!-- Tidak ada. Belum ada spec lain di proyek ini. -->

## Impact

- **Kode baru**: aplikasi Next.js di root repo, halaman rekap read-only, fetch server-side ke endpoint Apps Script dengan `revalidate`.
- **Ketergantungan eksternal**: endpoint `doGet` Apps Script yang mengembalikan JSON (dibuat terpisah) dan skema sheet yang disepakati.
- **Deploy**: Vercel; URL endpoint Apps Script disimpan sebagai environment variable (tidak terekspos ke browser).
- **Tidak berubah**: bot Telegram / `doPost`, isi spreadsheet, dan skema sheet.
