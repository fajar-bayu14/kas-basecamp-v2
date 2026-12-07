# Design

## Context

Web memvalidasi respons lewat `lib/parse.ts`: `nominal` harus number, `jenis` harus `MASUK`/`KELUAR`, `status`/`kategori` tidak boleh kosong, dan `nomor_hp` tidak boleh ada. Sheet sumber: `Anggota` dan `Transaksi`. Lihat `proposal.md`.

## Goals / Non-Goals

**Goals:**

- `doGet` container-bound yang mengembalikan JSON sesuai kontrak.
- Normalisasi tanggal, periode, nominal, dan nilai kosong.
- Langkah deploy dan simulasi lokal yang bisa diikuti.

**Non-Goals:**

- `doPost`/bot, autentikasi token, cache, atau operasi tulis.
- Mengubah kode web atau skema sheet.

## Decisions

### 1. Container-bound

Script dibuat dari spreadsheet (Extensions → Apps Script), memakai `SpreadsheetApp.getActiveSpreadsheet()`.

- **Kenapa**: tidak perlu hardcode spreadsheet ID.
- Alternatif standalone + `openById(SPREADSHEET_ID)` ditunda; kalau nanti dibutuhkan, ganti satu baris.

### 2. Baca kolom berdasarkan nama header

`getDataRange().getValues()`, baris pertama jadi peta `nama → indeks`, lalu setiap baris dipetakan ke objek. Baris kosong dilewati.

- **Kenapa**: urutan kolom boleh berubah tanpa mengubah kode.

### 3. Tanggal dan periode

Zona waktu `Asia/Jakarta`. Cell `Date` diformat dengan `Utilities.formatDate`: `yyyy-MM-dd` untuk `tanggal`, `yyyy-MM` untuk `periode`. Cell teks dipakai apa adanya.

### 4. Nominal ketat

`typeof nilai === "number"` dipakai langsung; selain itu `Number(teks)` dan jika NaN, lempar error yang menyebut nomor baris. Tidak ada pembersihan titik/koma lokal supaya kesalahan data tidak tersembunyi.

### 5. Default aman

`status` kosong → `AKTIF`; `kategori` kosong → `LAIN`; `keterangan`/`periode`/`catatan` kosong → null. `id`, `nama`, `tanggal`, `jenis`, dan `nominal` tetap wajib valid.

### 6. Error sebagai JSON

`doGet` menangkap error dan mengembalikan `{ "error": "..." }` dengan MIME JSON. Apps Script tidak bisa mengatur status HTTP, jadi web akan gagal di `parsePayload` dan menampilkan error state — lebih baik daripada angka salah.

### 7. Akses publik tanpa token

Deploy "Anyone" (`ANYONE_ANONYMOUS`) agar fetch server-side dari Vercel tidak kena login. Tidak ada `nomor_hp`, jadi data yang terbuka hanya data kas. Token ditunda sampai ada kebutuhan.

### 8. File dan simulasi lokal

- `apps-script/Code.gs` — logika.
- `apps-script/appsscript.json` — timezone, runtime V8, webapp access.
- `apps-script/README.md` — langkah deploy, URL `/exec`, env var, catatan versi baru.

Simulasi: deploy `/exec` → set `APPS_SCRIPT_URL` → `npm run dev`. `getKasData` memakai `cacheLife('minutes')`, jadi perubahan data bisa tertinggal sampai ~1 menit.

## Risks / Trade-offs

- **Nominal tersimpan sebagai teks** → endpoint sengaja gagal; perbaiki cell di sheet.
- **Akses "Anyone with Google account"** → fetch Vercel kena login; gunakan "Anyone".
- **Edit script tanpa deploy versi baru** → `/exec` tetap versi lama; deploy ulang.
- **Cache 60 detik** → data baru tidak langsung tampil; tunggu atau restart dev.
- **Timezone salah** → tanggal bergeser; set `Asia/Jakarta` di manifest.

## Migration Plan

1. Buat file Apps Script dan README.
2. Tempel ke editor spreadsheet, jalankan `testGetData`, deploy `/exec`.
3. `curl` endpoint untuk cek bentuk JSON dan tidak ada `nomor_hp`.
4. Set `APPS_SCRIPT_URL`, jalankan `npm run dev`, cek halaman.
5. Rollback: kosongkan env var → web kembali memakai mock.

## Open Questions

Tidak ada.
