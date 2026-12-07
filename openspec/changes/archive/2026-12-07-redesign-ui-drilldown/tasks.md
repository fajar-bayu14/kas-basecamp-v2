# Tasks

## 1. Setup

- [x] 1.1 Install `motion` dan pastikan `npm run build` sukses dengan satu komponen client yang mengimpornya
- [x] 1.2 Tambahkan token palet dan style `focus-visible` di `app/globals.css`; pastikan pasangan teks/latar memenuhi kontras AA (cek rasio manual)

## 2. Agregasi dan state URL

- [x] 2.1 Tambahkan `kelompokKategori(rekap)` di `lib/rekap.ts` (jumlah, totalMasuk, totalKeluar, total, porsi) dan pastikan test `node --test` mencakup porsi, kategori campuran, dan bulan kosong
- [x] 2.2 Tambahkan `parseKategori` untuk query param `kategori` (string tidak kosong atau null) dan pastikan test input valid, kosong, dan array lolos

## 3. Komponen drill-down

- [x] 3.1 Bangun breadcrumb `nav > ol` dengan leluhur yang bisa diklik dan `aria-current` pada level aktif; pastikan tampil benar untuk URL drill dan URL bulan saja
- [x] 3.2 Bangun filter bar (bulan, kategori, Reset filter); pastikan Reset kembali ke bulan berjalan tanpa kategori
- [x] 3.3 Bangun tiga kartu ringkasan dengan konteks porsi; pastikan angkanya cocok dengan hasil `hitungRekap`
- [x] 3.4 Bangun baris kategori yang dapat dibuka (tautan seluruh baris, hover, chevron, `aria-expanded`, `aria-controls`); pastikan buka/tutup mengubah URL dan kategori tanpa transaksi menampilkan "Tidak ada rincian"
- [x] 3.5 Bangun rincian transaksi inline dengan kolom nominal rata kanan dan `tabular-nums`; pastikan tampil di ponsel (daftar) dan desktop (tabel)
- [x] 3.6 Tambahkan animasi Motion untuk expand/collapse dan count-up, plus `useReducedMotion`; pastikan dengan `prefers-reduced-motion: reduce` tidak ada animasi gerak

## 4. Aksesibilitas dan responsif

- [x] 4.1 Pastikan focus state terlihat saat navigasi keyboard dan kontrol ikon punya `aria-label`; verifikasi dengan Tab di halaman
- [ ] 4.2 Verifikasi layout pada lebar 375px dan desktop; pastikan tidak ada scroll horizontal dan rincian tidak terpotong

## 5. Verifikasi

- [x] 5.1 Jalankan `npm test`, `npx tsc --noEmit`, `npm run lint`, dan `npm run build`; semuanya harus lolos
- [x] 5.2 Verifikasi tautan drill bisa dibagikan (`?bulan=&kategori=`) dan tombol back kembali ke scope sebelumnya

## Workflow follow-up

- Arsipkan change setelah review dan verifikasi selesai.
