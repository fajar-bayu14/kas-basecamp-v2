# Tasks

## 1. Scaffold Next.js

- [x] 1.1 Jalankan `create-next-app` di root repo (App Router, TypeScript, Tailwind, tanpa `src/`) dan pastikan `npm run dev` menampilkan halaman awal
- [x] 1.2 Rapikan struktur proyek (folder `app/`, `lib/`, `data/`) dan pastikan `npm run build` sukses
- [x] 1.3 Tambahkan `README.md` berisi cara menjalankan lokal dan variabel `APPS_SCRIPT_URL`, pastikan perintah di README berjalan apa adanya

## 2. Lapisan data

- [x] 2.1 Definisikan tipe TypeScript `Anggota`, `Transaksi`, dan `KasPayload` sesuai kontrak di `design.md` dan pastikan `npx tsc --noEmit` lolos
- [x] 2.2 Buat `data/mock.json` sesuai kontrak, memuat kasus `KAS_BULANAN` dengan `periode` beda bulan, transaksi `BATAL`, dan `PENGELUARAN` dengan `id_anggota` null; pastikan file ter-parse sebagai JSON valid
- [x] 2.3 Implementasikan fungsi akses data: fetch `APPS_SCRIPT_URL` dengan cache `use cache` + `cacheLife('minutes')`, fallback ke mock bila env kosong, dan validasi bentuk respons; pastikan test `node --test` untuk respons valid dan tidak valid lolos
- [x] 2.4 Implementasikan mapper yang hanya mengambil field yang diizinkan (tanpa `nomor_hp`) dan pastikan test memastikan `nomor_hp` tidak pernah lolos
- [x] 2.5 Implementasikan fungsi murni rekap bulanan (filter bulan: `periode` untuk `KAS_BULANAN`, `tanggal` untuk lainnya; kecualikan `BATAL`; hitung saldo) dan pastikan test mencakup iuran beda bulan, `BATAL` dikecualikan, dan bulan kosong
- [x] 2.6 Implementasikan parsing bulan dari query string dengan default bulan berjalan dan pastikan test untuk input valid dan tidak valid lolos

## 3. Halaman rekap

- [x] 3.1 Bangun halaman `/` dengan kartu total pemasukan, total pengeluaran, saldo, daftar transaksi, dan pemilih bulan; pastikan tampil benar dengan mock untuk satu bulan
- [x] 3.2 Pastikan transaksi `BATAL` tampil dengan penanda "Dibatalkan" dan tidak mengubah total, serta pengeluaran tanpa anggota tampil tanpa error
- [x] 3.3 Pastikan tautan bulan bisa dibagikan lewat `?bulan=YYYY-MM` dan tanpa parameter menampilkan bulan berjalan

## 4. Halaman anggota

- [x] 4.1 Bangun halaman `/anggota` menampilkan nama, status, dan tanggal gabung; pastikan `nomor_hp` tidak muncul di halaman maupun di data yang dikirim ke browser

## 5. Penanganan gagal

- [x] 5.1 Tampilkan halaman/pesan error saat endpoint tidak dapat dihubungi atau respons tidak valid; verifikasi dengan mengarahkan `APPS_SCRIPT_URL` ke URL yang salah dan memastikan tidak ada angka rekap yang tampil

## 6. Deploy Vercel

- [ ] 6.1 Deploy ke Vercel dan set `APPS_SCRIPT_URL`; pastikan URL produksi menampilkan rekap (mock atau endpoint asli)
- [x] 6.2 Perbarui `README.md` dengan langkah deploy dan daftar environment variable; pastikan isinya sesuai konfigurasi Vercel

## 7. Verifikasi integrasi

- [x] 7.1 Setelah endpoint `doGet` asli tersedia, arahkan `APPS_SCRIPT_URL` ke sana dan pastikan total pemasukan, pengeluaran, dan saldo cocok dengan isi spreadsheet untuk satu bulan sampel
- [ ] 7.2 Periksa tampilan di layar ponsel dan desktop; pastikan tabel tidak terpotong dan navigasi bulan berfungsi

## Workflow follow-up

- Arsipkan change setelah review dan verifikasi integrasi selesai.
