# Design

## Context

Kode saat ini memakai `app/components/kategori-list.tsx` yang merender baris kategori dan menyisipkan tabel anak saat dibuka, plus `app/components/breadcrumb.tsx`. Filter bar sudah auto-apply. `refine-drilldown-single-table` sudah diimplementasikan tetapi belum diarsipkan, sehingga main spec `kas-drilldown` masih versi sebelum refine. Lihat `proposal.md` untuk motivasi.

## Goals / Non-Goals

**Goals:**

- Dua tabel datar: Pemasukan dan Pengeluaran, tanpa collapse.
- Filter bulan/kategori auto-apply dan menyaring kedua tabel.
- Mobile tiga kolom tanpa scroll horizontal.
- Kartu ringkasan tetap menjadi gambaran bulan.

**Non-Goals:**

- Menggabung kategori `KAS_BULANAN` / `SETORAN_ANGGOTA`.
- Menambah data, API, atau bot.
- Mempertahankan breadcrumb atau drill-down.

## Decisions

### 1. Pisahkan berdasarkan `jenis`, bukan kategori

`MASUK` masuk tabel Pemasukan, `KELUAR` masuk tabel Pengeluaran. Kategori tetap ditampilkan sebagai label di kolom Uraian.

- **Kenapa**: `jenis` adalah sumber kebenaran arah uang; kategori `LAIN` bisa berisi keduanya. Memisah berdasarkan kategori akan salah untuk kasus itu.
- Alternatif "satu tabel dengan kolom jenis" ditolak karena user memilih dua tabel.

### 2. Satu komponen tabel dipakai dua kali

Komponen `TabelTransaksi` menerima judul, daftar baris, dan subtotal; dirender dua kali di `app/page.tsx`.

- Kolom: `Tanggal | Uraian | Nominal`.
- `Uraian` berisi kategori + keterangan, dengan nama anggota di baris kedua.
- Subtotal di `<tfoot>` (atau baris terakhir) dan hanya menghitung transaksi non-`BATAL`.
- Tabel kosong menampilkan baris "Tidak ada transaksi".

### 3. Filter kategori menyaring tabel, kartu tetap total bulan

`?kategori=` menjadi filter baris, bukan pembuka kategori. Kartu ringkasan tetap menampilkan total bulan agar tidak berubah saat filter berganti.

- `opsiKategori` tetap diambil dari seluruh kategori bulan.
- `hitungRekap` tidak berubah; filter dilakukan pada daftar transaksi sebelum dipecah.

### 4. Hapus breadcrumb dan collapse

`app/components/breadcrumb.tsx` dilepas dari halaman (file boleh dihapus). Tidak ada `aria-expanded`, `aria-controls`, atau `motion.tbody` collapse lagi. Judul halaman "Rekap Kas" + filter sudah cukup.

### 5. Helper pemisahan + subtotal

Tambah fungsi murni di `lib/rekap.ts`:

```ts
transaksiPerJenis(daftar, kategori) -> {
  masuk: TransaksiBaris[];
  keluar: TransaksiBaris[];
  totalMasuk: number;
  totalKeluar: number;
}
```

Fungsi menyaring kategori bila dipilih, memisah `jenis`, mengurutkan tanggal terbaru, dan menghitung subtotal dari transaksi non-`BATAL`. Diuji dengan `node --test`.

### 6. Mobile

Setiap tabel memakai tiga kolom, `text-sm`, padding kecil. Kategori dan nama anggota menyatu di Uraian. Nominal `whitespace-nowrap tabular-nums`. Tidak ada `min-width` atau `overflow-x-auto`.

### 7. Animasi

Collapse hilang, jadi Motion dipakai untuk count-up kartu. Fade tabel memakai CSS `@keyframes` + `@media (prefers-reduced-motion: reduce)` sehingga tetap benar tanpa JS dan tanpa state client.

## Risks / Trade-offs

- **Delta bertabrakan dengan `refine-drilldown-single-table`** → arsipkan change itu lebih dulu sebelum change ini diarsipkan.
- **Halaman lebih panjang** → dua tabel; subtotal per tabel membantu scan.
- **Filter kategori membuat salah satu tabel kosong** → tampilkan "Tidak ada transaksi" agar jelas.
- **Nama capability `kas-drilldown` tidak lagi cocok** → dipertahankan sebagai jalur historis; rename bisa dilakukan terpisah.
- **Tabel kosong tanpa subtotal** → jangan tampilkan Rp 0 palsu; sembunyikan subtotal atau tampilkan "—".

## Migration Plan

1. Arsipkan `refine-drilldown-single-table` (opsional tapi disarankan) agar main spec sinkron.
2. Tambah helper + test.
3. Ganti komponen tabel, update halaman, hapus breadcrumb.
4. Verifikasi test, tsc, lint, build, lalu cek dua tabel dan filter.
5. Rollback: kembalikan `kategori-list.tsx` dan halaman versi sebelumnya.

## Open Questions

Tidak ada.
