# Tasks

## 1. Tabel tunggal

- [x] 1.1 Tulis ulang `kategori-list.tsx` menjadi satu `<table>`: baris kategori, baris transaksi anak di `<tbody>` yang sama, dan baris "Tidak ada rincian"; pastikan URL drill menampilkan transaksi anak sebagai baris tabel yang sama, bukan tabel terpisah
- [x] 1.2 Terapkan layout tiga kolom (Tanggal, Uraian, Nominal) dengan nama anggota menyatu di Uraian; pastikan tidak ada scroll horizontal pada 375px
- [x] 1.3 Tambahkan animasi fade baris anak dengan Motion dan `useReducedMotion`; pastikan tanpa gerak saat prefers-reduced-motion aktif

## 2. Filter otomatis

- [x] 2.1 Ubah `filter-bar.tsx` menjadi client component yang `router.push` saat bulan berubah, dan hapus tombol "Terapkan"; pastikan rekap berganti tanpa klik tombol
- [x] 2.2 Pastikan perubahan kategori langsung membuka kategori tersebut dan "Reset filter" tetap kembali ke bulan berjalan tanpa kategori

## 3. Aksesibilitas

- [x] 3.1 Tambahkan `caption` sr-only, `th scope="col"`, `aria-expanded`, dan `aria-controls`; pastikan focus state terlihat dan kontrol ikon tidak kehilangan nama aksesibel

## 4. Verifikasi

- [x] 4.1 Jalankan `npm test`, `npx tsc --noEmit`, `npm run lint`, dan `npm run build`; semuanya harus lolos
- [x] 4.2 Verifikasi tautan drill (`?bulan=&kategori=`) tetap shareable dan tombol back kembali ke scope sebelumnya

## Workflow follow-up

- Arsipkan change setelah review dan verifikasi selesai.
