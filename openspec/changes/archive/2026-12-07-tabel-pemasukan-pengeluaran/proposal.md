# Proposal

## Why

Konsep collapse masih menyembunyikan transaksi di balik klik dan mencampur pemasukan dengan pengeluaran dalam satu daftar. Opsi B memisahkan semua transaksi ke dua tabel datar — pemasukan dan pengeluaran — sehingga seluruh data langsung terlihat, mudah dipindai, dan sesuai kebiasaan buku kas.

## What Changes

- Hapus collapse, breadcrumb, dan baris kategori yang bisa dibuka.
- Tampilkan **dua tabel terpisah**: Pemasukan (`jenis = MASUK`) dan Pengeluaran (`jenis = KELUAR`), masing-masing dengan subtotal.
- Semua transaksi tampil langsung; tidak ada klik untuk melihat rincian.
- Filter bulan dan kategori tetap **auto-apply**; filter kategori menyaring baris di kedua tabel, bukan membuka kategori.
- Kartu ringkasan tetap menampilkan total bulan dan kategori penyumbang terbesar; daftar porsi per kategori dihapus.
- Transaksi `BATAL` tetap tampil dicoret dan tidak dihitung di subtotal.
- `?bulan=` dan `?kategori=` tetap shareable dan back-friendly; breadcrumb dihapus.
- Di ponsel setiap tabel memakai tiga kolom (tanggal, uraian, nominal) dengan kategori dan nama anggota menyatu di kolom uraian, tanpa scroll horizontal.

## Capabilities

### New Capabilities

<!-- Tidak ada. -->

### Modified Capabilities

- `kas-drilldown`: perilaku drill-down/collapse diganti dua tabel datar pemasukan dan pengeluaran. Nama capability dipertahankan sebagai jalur historis; isi requirement yang berubah.

## Impact

- **Kode**: `app/page.tsx`, `app/components/kategori-list.tsx` diganti komponen tabel transaksi, `app/components/breadcrumb.tsx` dilepas dari halaman, `app/components/filter-bar.tsx` tetap auto-apply, `lib/rekap.ts` ditambah helper pemisahan/filter per jenis.
- **Spec**: tiga requirement drill-down dihapus, beberapa dimodifikasi, requirement tabel pemasukan/pengeluaran ditambah.
- **Tidak berubah**: kontrak JSON, bot Telegram, skema sheet, kartu ringkasan, aturan `periode`/`BATAL`.
- **Urutan arsip**: `refine-drilldown-single-table` sudah selesai tetapi belum diarsipkan. Arsipkan change itu lebih dulu sebelum change ini, agar delta `kas-drilldown` tidak saling menimpa.
