# Design

## Context

Saat ini `app/components/kategori-list.tsx` merender `<ul>` baris kategori; setiap kategori yang terbuka menyisipkan tabel desktop + daftar mobile sendiri. `app/components/filter-bar.tsx` adalah form server dengan tombol "Terapkan". Lihat `proposal.md` untuk motivasi.

## Goals / Non-Goals

**Goals:**

- Satu `<table>` untuk kategori dan transaksi anak.
- Filter langsung jalan saat nilai berubah.
- Tetap tanpa scroll horizontal di 375px dan tetap aksesibel.

**Non-Goals:**

- Menggabung kategori `KAS_BULANAN` / `SETORAN_ANGGOTA` (keputusan terpisah, belum final).
- Mengubah kontrak data, agregasi, atau bot.
- Menambah library baru.

## Decisions

### 1. Satu tabel tiga kolom

Struktur: `Tanggal | Uraian | Nominal`.

- **Baris kategori**: `<td colSpan={2}>` berisi tautan kategori (nama, jumlah transaksi, porsi, chevron) dan `<td>` nominal total. `colSpan` membuat area klik besar tanpa `<a>` membungkus `<tr>` (tidak valid di HTML tabel).
- **Baris transaksi anak**: tiga `<td>`; nama anggota digabung ke kolom Uraian sebagai baris kedua.
- **Kategori kosong**: satu baris `<td colSpan={3}>` berisi "Tidak ada rincian".

Tiga kolom dipilih agar muat di 375px tanpa scroll horizontal. Alternatif empat kolom + `overflow-x-auto` ditolak karena melanggar requirement responsif.

### 2. Expand/collapse tetap lewat URL

`?kategori=` tetap menjadi satu-satunya state. Baris anak dirender di `<tbody>` yang sama saat kategori terbuka. Tidak ada state client untuk kebenaran data.

- **Kenapa**: shareable, back bekerja, dan server tetap sumber kebenaran.
- **Trade-off**: buka/tutup memicu navigasi; data sudah di-cache.

### 3. Tautan baris, bukan `<a>` membungkus `<tr>`

HTML tidak mengizinkan `<a>` membungkus `<tr>`. Tautan diletakkan di `<td colSpan={2}>` sehingga sebagian besar baris bisa diklik, dengan hover highlight di `<tr>`. Ini tetap kontrol yang fokusabel dan punya `aria-expanded`/`aria-controls`.

### 4. Filter auto-apply

`filter-bar.tsx` menjadi client component dan memakai `useRouter`.

- Perubahan bulan: `router.push("/?bulan=<baru>")` — kategori direset karena daftar kategori bisa berbeda.
- Perubahan kategori: `router.push("/?bulan=<bulan>&kategori=<kategori>")` atau tanpa `kategori` bila kosong.
- Tombol "Terapkan" dihapus; "Reset filter" tetap `<Link href="/">`.
- `useTransition` dipakai untuk menandai `aria-busy` saat navigasi berjalan.

### 5. Animasi

Kelompok baris anak dibungkus `motion.tbody` + `AnimatePresence` dengan fade (`opacity`); `motion.tbody` juga menjadi target `aria-controls`. Animasi tinggi baris tabel tidak andal lintas browser, jadi hanya opacity. `useReducedMotion` mematikan transisi.

### 6. Aksesibilitas

- `<table>` punya `<caption className="sr-only">`.
- `<th scope="col">` untuk tiga kolom.
- Tautan kategori: `aria-expanded`, `aria-controls`; chevron `aria-hidden`.
- Nominal `text-right tabular-nums`.
- `focus-visible` global tetap berlaku.

## Risks / Trade-offs

- **Auto-apply memicu navigasi tiap perubahan** → data di-cache; `useTransition` memberi umpan balik.
- **Fade-only animation terasa kurang** → cukup untuk perubahan baris tabel; height animation tidak stabil.
- **Uraian panjang di ponsel** → kolom Uraian wrap, nominal `whitespace-nowrap`; verifikasi 375px.
- **Tanpa JS filter tidak jalan** → aplikasi ini memang butuh JS (Next.js); tidak ada fallback tombol.
- **Tautan tidak menutupi seluruh baris** → `colSpan` memperluas area klik; sel nominal tetap statis.

## Migration Plan

1. Tulis ulang `kategori-list.tsx` dan `filter-bar.tsx`.
2. Verifikasi `npm test`, `tsc`, `lint`, `build`.
3. Cek URL drill, auto-filter, dan 375px.
4. Rollback: kembalikan dua komponen; data dan API tidak berubah.

## Open Questions

Tidak ada.
