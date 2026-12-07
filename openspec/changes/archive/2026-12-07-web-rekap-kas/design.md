# Design

## Context

Repo masih kosong (hanya `openspec/`). Data kas disimpan di Google Sheets dan ditulis oleh bot Telegram lewat Apps Script. Change ini hanya membangun sisi **baca**: web publik yang menampilkan data. Lihat `proposal.md` untuk motivasi.

Batasan yang membentuk desain:

- Web di-hosting di **Vercel**, jadi tidak ada disk persisten dan tidak ada database di sisi web.
- Sumber data satu-satunya adalah endpoint JSON Apps Script (`doGet`). Endpoint itu dibuat di luar change ini; web dikembangkan melawan data mock dengan kontrak yang sama.
- Skema data sudah tetap: `Anggota` dan `Transaksi` (termasuk `periode` dan `status`).
- `nomor_hp` bersifat privat.

## Goals / Non-Goals

**Goals:**

- Halaman rekap read-only: ringkasan bulanan, daftar transaksi per bulan, daftar anggota.
- Data diambil server-side dari Apps Script, URL endpoint tidak terekspos ke browser.
- Web bisa dibangun dan dites tanpa endpoint asli (mock-first).
- Tampilan aman: `nomor_hp` tidak pernah sampai ke browser.

**Non-Goals:**

- Form input / aksi tulis apa pun.
- Implementasi `doGet`/`doPost` Apps Script dan bot Telegram.
- Login, otorisasi, atau multi-organisasi.
- Database di sisi web.

## Decisions

### 1. Next.js App Router di Vercel, fetch server-side

Server Component (atau Route Handler) mengambil JSON dari Apps Script, lalu halaman dirender di server.

- **Kenapa bukan client-side fetch**: endpoint tidak terekspos ke browser, tidak ada urusan CORS, dan agregasi rekap tidak membebani perangkat pengunjung.
- **Kenapa bukan static export**: rekap harus ikut berubah tanpa rebuild; static export butuh redeploy tiap ada transaksi baru.
- Data di-cache dengan `use cache` + `cacheLife('minutes')` (revalidate 1 menit) agar beban ke Apps Script kecil dan data tetap cukup segar. Bulan berjalan juga dibaca di scope `use cache` agar tidak memicu error prerender `new Date()`.

### 2. Kontrak JSON dari `doGet`

`doGet` mengembalikan satu objek JSON. Nama field **persis** mengikuti kolom sheet.

```json
{
  "generated_at": "2026-12-07T10:00:00Z",
  "anggota": [
    {
      "id_anggota": "AGT-001",
      "nama": "Budi",
      "status": "AKTIF",
      "tanggal_gabung": "2025-01-15",
      "catatan": ""
    }
  ],
  "transaksi": [
    {
      "id_transaksi": "TRX-20261207-001",
      "tanggal": "2026-12-05",
      "jenis": "MASUK",
      "nominal": 50000,
      "id_anggota": "AGT-001",
      "kategori": "KAS_BULANAN",
      "keterangan": "Iuran Desember",
      "periode": "2026-12",
      "status": "AKTIF"
    },
    {
      "id_transaksi": "TRX-20261207-002",
      "tanggal": "2026-12-06",
      "jenis": "KELUAR",
      "nominal": 150000,
      "id_anggota": null,
      "kategori": "PENGELUARAN",
      "keterangan": "Beli ATK",
      "periode": null,
      "status": "AKTIF"
    }
  ]
}
```

Aturan kontrak:

- `nominal` selalu angka positif; arah dari `jenis` (`MASUK`/`KELUAR`).
- `id_anggota` boleh `null` (pengeluaran).
- `periode` berformat `YYYY-MM`, hanya terisi untuk `KAS_BULANAN`.
- Tanggal berformat `YYYY-MM-DD`.
- `nomor_hp` **tidak ada** di kontrak. Web juga hanya memetakan field yang diizinkan (pertahanan berlapis).

### 3. Agregasi rekap dihitung di web, bukan di Apps Script

`doGet` tetap "bodoh": hanya mengembalikan array `anggota` dan `transaksi`. Logika rekap (total, saldo, aturan `periode`, pengecualian `BATAL`) ada di satu tempat di web.

- **Kenapa**: Apps Script tetap sederhana dan tidak perlu di-deploy ulang tiap aturan tampilan berubah; logika rekap mudah dites sebagai fungsi murni.
- **Trade-off**: web menerima semua transaksi. Untuk skala kas organisasi (ribuan baris) ini tidak masalah; bila tumbuh besar, pindahkan agregasi ke `doGet` atau tambah filter bulan di endpoint.

### 4. Filter bulan lewat query string

Bulan terpilih disimpan di URL (`/?bulan=2026-12`). Tanpa parameter, dipakai bulan berjalan. Ini membuat tautan rekap bisa dibagikan dan di-bookmark.

### 5. Mock-first

Data mock JSON disimpan di repo dan dipakai lewat satu fungsi akses data. Mengganti ke endpoint asli cukup mengisi environment variable `APPS_SCRIPT_URL`. Bila variabel kosong, web memakai mock.

### 6. Struktur halaman

- `/` — rekap bulan terpilih: kartu total pemasukan/pengeluaran/saldo + daftar transaksi + pemilih bulan.
- `/anggota` — daftar anggota (nama, status, tanggal gabung).
- Halaman error bila data gagal diambil.

### 7. Gaya dan komponen

Tailwind CSS bawaan Next.js, tanpa library UI tambahan. Tabel sederhana, responsif.

## Risks / Trade-offs

- **Data bisa tertinggal hingga 60 detik** → `cacheLife('minutes')`; turunkan bila perlu, dengan konsekuensi beban Apps Script naik.
- **Apps Script lambat / cold start** → cache ISR menutupi; fetch diberi batas waktu dan halaman error bila lewat.
- **Sheet diedit manual sehingga data tidak valid** → validasi respons; bila gagal, tampilkan error, jangan tampilkan angka.
- **Endpoint publik bocor `nomor_hp`** → `doGet` wajib tidak mengirimnya; web tetap memetakan field yang diizinkan sebagai lapisan kedua.
- **Volume transaksi besar** → ambil semua dulu; tambah paginasi/filter endpoint bila melewati ribuan baris per bulan.
- **Vercel function timeout** → permintaan ke Apps Script harus cepat; cache mengurangi frekuensi.

## Migration Plan

1. Scaffold Next.js di root repo, bangun UI dengan data mock.
2. Deploy preview ke Vercel, verifikasi tampilan dan halaman error.
3. Set `APPS_SCRIPT_URL` ke endpoint `doGet` asli setelah endpoint siap.
4. Rollback: hapus deployment / kosongkan env var (web kembali memakai mock). Tidak ada migrasi data.

## Open Questions

Tidak ada yang memblokir. Paginasi daftar transaksi ditunda sampai volume benar-benar menuntut.
