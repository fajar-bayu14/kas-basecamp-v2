# Proposal

## Why

Drill-down saat ini merender tabel terpisah di dalam setiap kategori yang dibuka. Akibatnya tampilan terpecah: membandingkan transaksi antar kategori jadi sulit, dan filter masih butuh klik "Terapkan". Satu tabel dengan baris yang bisa di-collapse dan filter yang langsung jalan membuat data lebih jelas dan cepat ditelusuri.

## What Changes

- Ganti tabel per kategori menjadi **satu tabel**: baris kategori dan baris transaksi anak hidup di `<tbody>` yang sama.
- Collapse/expand tetap dikendalikan `?kategori=` di URL, sehingga tetap shareable dan back-friendly.
- Baris transaksi anak muncul sebagai baris tabel (bukan tabel bersarang), dengan animasi fade yang menghormati `prefers-reduced-motion`.
- Filter bulan dan kategori **langsung diterapkan saat berubah**; tombol "Terapkan" dihapus, tautan "Reset filter" tetap ada.
- Kategori tanpa transaksi tetap menampilkan baris "Tidak ada rincian" di dalam tabel.
- Di ponsel tabel memakai tiga kolom (Tanggal, Uraian, Nominal) dengan nama anggota menyatu di kolom Uraian, sehingga tidak ada scroll horizontal.
- Kolom angka tetap rata kanan dengan `tabular-nums`.

## Capabilities

### New Capabilities

<!-- Tidak ada. -->

### Modified Capabilities

- `kas-drilldown`: filter bar berubah menjadi auto-apply tanpa tombol, dan baris kategori berubah menjadi satu tabel collapse dengan transaksi anak sebagai baris tabel yang sama.

## Impact

- **Kode**: `app/components/filter-bar.tsx` (client, router push saat berubah), `app/components/kategori-list.tsx` (satu `<table>`), penyesuaian kecil di `app/page.tsx`.
- **Tidak berubah**: kontrak JSON, bot, skema sheet, agregasi `kelompokKategori`, aturan `periode`/`BATAL`.
- **Dependensi**: tidak ada tambahan; tetap memakai Motion yang sudah terpasang.
