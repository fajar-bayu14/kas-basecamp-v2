# Design

## Context

UI saat ini (`app/page.tsx`) datar: tiga kartu ringkasan + satu tabel transaksi untuk bulan terpilih. Data sudah punya hierarki alami lewat kolom `kategori`, `jenis`, `periode`, dan `status`. Next.js 16 dengan Cache Components; `getKasData()` di-cache `use cache` + `cacheLife('minutes')`; agregasi murni ada di `lib/rekap.ts`. Lihat `proposal.md` untuk motivasi.

## Goals / Non-Goals

**Goals:**

- Drill-down bulan → kategori → transaksi memakai data yang sudah ada.
- State drill di URL, shareable dan back-friendly.
- Nyaman di ponsel dan desktop, aksesibel WCAG AA.
- Animasi secukupnya dengan satu library.

**Non-Goals:**

- Menambah data, sheet, atau field baru.
- Tampilan tahunan / all-time (tidak ada di halaman sekarang).
- Mengubah bot, `doGet`, atau kontrak JSON.
- Lenis / GSAP.

## Decisions

### 1. Hierarki dari data yang ada

Baris drill = kategori yang muncul pada bulan terpilih. Tidak ada level baru yang butuh data baru. Urutan kategori tetap: `KAS_BULANAN`, `SETORAN_ANGGOTA`, `SALDO_AWAL`, `PENGELUARAN`, `LAIN`; kategori tak dikenal tampil dengan nama aslinya.

Alternatif year view ditolak: datanya bisa diagregasi, tapi style guide meminta hanya memakai konten yang sudah ada di halaman, bukan mengarang level baru.

### 2. Disclosure lewat URL, bukan state client

Membuka kategori = navigasi ke URL yang sama dengan `?bulan=...&kategori=...`. Menutup = URL tanpa `kategori`.

- **Kenapa**: server-rendered, shareable, tombol back bekerja, `aria-expanded` bisa dihitung dari URL, dan tidak perlu state hydration untuk kebenaran data.
- **Trade-off**: toggle memicu navigasi server. Data sudah di-cache, jadi murah.
- Alternatif `useState` client ditolak karena tidak shareable dan back tidak bekerja.

### 3. Motion saja

Tambah `motion` untuk expand/collapse (`AnimatePresence` + height/opacity), transisi masuk, dan count-up angka ringkasan. Gunakan `useReducedMotion` untuk mematikan gerak.

- **Lenis** dilewati: halaman pendek, smooth scroll tidak menambah nilai.
- **GSAP** dilewati: tumpang tindih dengan Motion dan menambah bundle untuk halaman read-only.

### 4. Layout responsif

- **Ponsel (<640px)**: breadcrumb bisa di-scroll horizontal, kartu ringkasan ditumpuk, baris kategori full-width, rincian transaksi tampil sebagai daftar bertumpuk (bukan tabel), tidak ada scroll horizontal.
- **Desktop (>=640px)**: kartu 3 kolom, baris kategori dengan kolom angka rata kanan, rincian sebagai tabel.

Satu markup dengan Tailwind breakpoint; hindari dua implementasi terpisah.

### 5. Palet dan kontras

Token di `globals.css`:

| Peran | Nilai | Pemakaian |
| --- | --- | --- |
| `--background` | `#FFFFFF` | latar |
| `--foreground` | `#1F2937` | teks utama (~14:1) |
| `--muted` | `#4B5563` | teks sekunder (~7.6:1) |
| `--primary` | `#6366F1` | border, fill, aksen besar |
| `--primary-text` | `#4F46E5` | teks/tautan di atas putih (~6.3:1) |
| `--success` | `#10B981` | latar badge |
| `--success-text` | `#047857` | teks nominal masuk (~5.5:1) |
| `--warning` | `#F59E0B` | latar badge |
| `--warning-text` | `#B45309` | teks nominal keluar (~5:1) |
| `--border` | `#E5E7EB` | garis |
| `--accent-soft` | `#C7D2FE` | latar highlight |

Aturan: warna terang (`#6366F1`, `#10B981`, `#F59E0B`) hanya untuk latar/border/teks besar; teks normal memakai varian `*-text` yang lebih gelap. Tombol utama memakai `#4F46E5` dengan teks putih, bukan `#6366F1`.

### 6. Aksesibilitas

- Breadcrumb: `<nav aria-label="Breadcrumb"><ol>`, level aktif `aria-current="page"`.
- Baris kategori: elemen tautan dengan `aria-expanded` dan `aria-controls` ke region rincian; chevron dekoratif `aria-hidden`.
- Kontrol ikon saja (chevron, reset) punya `aria-label`.
- `focus-visible` ring memakai `--primary` dengan offset.
- `prefers-reduced-motion` mematikan transisi.

### 7. Agregasi kategori

Tambah fungsi murni `kelompokKategori(rekap)` di `lib/rekap.ts` yang mengembalikan per kategori: `jumlah`, `totalMasuk`, `totalKeluar`, `total`, dan `porsi` terhadap total jenisnya. Diuji dengan `node --test`.

## Risks / Trade-offs

- **Toggle kategori terasa lambat di koneksi buruk** → data di-cache dan payload kecil; gunakan `Link` dengan prefetch.
- **Motion menambah JS client** → batasi ke satu komponen client (rincian + count-up); sisanya server component.
- **Kontras aksen mudah jatuh di bawah AA** → pakai token `*-text` yang lebih gelap untuk teks; warna terang hanya latar.
- **Kategori tak dikenal dari sheet** → fallback ke nama asli, jangan crash.
- **Drill-down di ponsel terasa bersarang** → breadcrumb + tombol kembali yang jelas.

## Migration Plan

1. Install `motion`, tambah token palet.
2. Perluas agregasi + test.
3. Ganti `app/page.tsx` bertahap: breadcrumb → filter → kartu → tabel kategori → rincian.
4. Verifikasi `npm test`, `tsc`, `lint`, `build`, lalu cek 375px dan desktop.
5. Rollback: kembalikan `app/page.tsx` versi sebelumnya; lapisan data tidak berubah.

## Open Questions

Tidak ada.
