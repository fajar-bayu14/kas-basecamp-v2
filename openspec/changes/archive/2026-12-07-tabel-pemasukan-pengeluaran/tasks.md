# Tasks

## 1. Helper data

- [x] 1.1 Tambahkan `transaksiPerJenis(daftar, kategori)` di `lib/rekap.ts` (saring kategori, pisahkan MASUK/KELUAR, urutkan tanggal terbaru, subtotal tanpa BATAL) dan pastikan test `node --test` mencakup filter kategori, kedua jenis, BATAL, dan daftar kosong

## 2. Dua tabel

- [x] 2.1 Buat komponen `TabelTransaksi` dengan tiga kolom (Tanggal, Uraian, Nominal), subtotal di footer, baris "Tidak ada transaksi", dan penanda "Dibatalkan"; pastikan tampil benar dengan data mock
- [x] 2.2 Ubah `app/page.tsx` untuk merender tabel Pemasukan dan Pengeluaran memakai helper, serta hapus breadcrumb dari halaman; pastikan kedua tabel muncul dengan subtotal masing-masing
- [x] 2.3 Hapus komponen collapse/breadcrumb yang tidak terpakai; pastikan tidak ada lagi `aria-expanded`/`aria-controls` untuk membuka kategori
- [x] 2.4 Pastikan filter kategori menyaring baris di kedua tabel (bukan membuka kategori) dan filter bulan tetap auto-apply
- [x] 2.5 Pastikan layout ponsel memakai tiga kolom per tabel, kategori dan anggota menyatu di Uraian, dan tidak ada scroll horizontal pada 375px
- [x] 2.6 Tambahkan fade halus saat tabel berubah dan matikan lewat `prefers-reduced-motion`; pastikan tanpa animasi saat prefers-reduced-motion aktif

## 3. Aksesibilitas

- [x] 3.1 Tambahkan `caption` sr-only dan `th scope="col"` pada kedua tabel; pastikan focus state terlihat dan tidak ada kontrol ikon tanpa nama aksesibel

## 4. Verifikasi

- [x] 4.1 Jalankan `npm test`, `npx tsc --noEmit`, `npm run lint`, dan `npm run build`; semuanya harus lolos
- [x] 4.2 Verifikasi `?bulan=2026-12&kategori=KAS_BULANAN` menyaring kedua tabel, tabel kosong menampilkan "Tidak ada transaksi", dan transaksi BATAL tetap tampil tanpa masuk subtotal

## Workflow follow-up

- Arsipkan `refine-drilldown-single-table` lebih dulu, lalu arsipkan change ini agar delta `kas-drilldown` tidak bertabrakan.
