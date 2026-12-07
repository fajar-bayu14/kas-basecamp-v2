# Proposal

## Why

Tampilan rekap saat ini datar: tiga kartu ringkasan lalu satu tabel transaksi untuk bulan terpilih. Anggota tidak bisa menelusuri dari angka ringkasan ke kategori penyusunnya, dan tabel lebar menyulitkan di ponsel — padahal kanal utama produk ini adalah tautan dari Telegram. Pola **Drill-Down Analytics** memberi eksplorasi bertingkat, tetapi harus diadaptasi agar tetap nyaman di ponsel dan desktop.

## What Changes

- Terapkan hierarki **bulan → kategori → transaksi** memakai data yang sudah ada (tidak menambah data baru).
- Tambah **breadcrumb** yang setiap level leluhurnya bisa diklik.
- Tambah **filter bar** (bulan, kategori) dengan tautan **Reset filter**.
- Tiga kartu ringkasan menampilkan konteks **porsi terhadap total** (mis. kontribusi kategori terhadap pemasukan).
- Tabel kategori menjadi **baris drillable**: seluruh baris bisa diklik, ada hover highlight dan chevron.
- Rincian transaksi muncul **inline** lewat disclosure dengan `aria-expanded`; bila kategori tidak punya rincian, tampilkan "Tidak ada rincian", bukan angka placeholder.
- Jalur drill disimpan di **URL query params** (`?bulan=YYYY-MM&kategori=...`) agar setiap level bisa dibagikan dan tombol back bekerja.
- Kolom angka **rata kanan** dengan `tabular-nums`.
- **Responsif untuk ponsel dan desktop**: kartu ditumpuk, rincian disclosure, tanpa scroll horizontal di ponsel.
- Animasi memakai **Motion** (expand/collapse, transisi, count-up) dan menghormati `prefers-reduced-motion`.
- Penyesuaian **WCAG AA**: kontras teks, focus state terlihat, `aria-label` untuk kontrol ikon.
- Palet: `#FFFFFF`, `#1F2937`, `#6366F1`; aksen `#10B981`, `#F59E0B`, `#E5E7EB`, `#C7D2FE`.

## Capabilities

### New Capabilities

- `kas-drilldown`: navigasi eksplorasi bertingkat rekap kas — breadcrumb, filter, ringkasan per scope dengan porsi, baris kategori yang bisa dibuka, dan state URL yang shareable, dengan perilaku responsif dan aksesibel.

### Modified Capabilities

<!-- Tidak ada. `openspec/specs/` masih kosong; `kas-rekap` di change web-rekap-kas belum diarsipkan. Change ini menambah lapisan presentasi, bukan mengubah aturan data. -->

## Impact

- **Kode**: `app/page.tsx`, `app/layout.tsx`, `app/ui.tsx`, `app/globals.css`, komponen baru (breadcrumb, filter bar, kartu ringkasan, tabel kategori, baris expandable), `lib/rekap.ts` (agregasi per kategori), `package.json` (Motion).
- **Tidak berubah**: kontrak JSON `doGet`, bot Telegram, skema sheet, dan aturan perhitungan `periode`/`BATAL` dari `kas-rekap`.
- **Dependensi**: hanya menambah `motion`. Lenis dan GSAP tidak dipakai karena tumpang tindih dengan Motion dan menambah bundle untuk halaman read-only.
- **Deploy**: tetap Vercel; tidak ada perubahan environment variable.
