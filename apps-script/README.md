# Apps Script — Get Data

Endpoint JSON read-only untuk web rekap kas. Fokus tahap ini: `doGet` agar web lokal bisa membaca spreadsheet.

## 1. Tempel ke spreadsheet

1. Buka spreadsheet kas → **Extensions → Apps Script**.
2. Ganti isi `Code.gs` dengan isi `apps-script/Code.gs`.
3. Buka **Project Settings → Show "appsscript.json" manifest file**, lalu ganti dengan isi `apps-script/appsscript.json`.
4. Simpan.

## 2. Uji di editor

Pilih fungsi `testGetData` → **Run**, setujui izin. Buka **Execution log** dan pastikan:

- ada `anggota` dan `transaksi`;
- `nominal` berupa angka, bukan teks;
- tidak ada `nomor_hp`.

## 3. Deploy

1. **Deploy → New deployment → Web app**.
2. Description: `get-data`.
3. **Execute as**: Me.
4. **Who has access**: **Anyone**.
5. **Deploy**, lalu salin URL yang berakhiran `/exec`.

> Kalau memilih "Anyone with Google account", fetch dari Vercel akan kena login dan gagal.

## 4. Cek endpoint

```bash
curl -L "https://script.google.com/macros/s/XXXX/exec"
```

> Wajib `-L`: Apps Script membalas `302` ke `script.googleusercontent.com`. Tanpa `-L`, body kosong.

Pastikan `generated_at`, `anggota`, dan `transaksi` ada, `nominal` berupa angka, dan `nomor_hp` tidak muncul.

## 5. Simulasi di web lokal

```bash
APPS_SCRIPT_URL="https://script.google.com/macros/s/XXXX/exec" npm run dev
```

Atau buat `.env.local`:

```bash
APPS_SCRIPT_URL=https://script.google.com/macros/s/XXXX/exec
```

Buka http://localhost:3000. Web sekarang membaca spreadsheet, bukan `data/mock.json`.

## Catatan

- `getKasData` memakai cache `cacheLife('minutes')`; data baru bisa tertinggal sampai ~1 menit.
- Setiap mengubah `Code.gs`, deploy versi baru: **Manage deployments → Edit → Version: New version → Deploy**. URL `/exec` tetap sama.
- `nomor_hp` tidak pernah dibaca oleh `bacaAnggota`, jadi tidak mungkin bocor lewat endpoint ini.
- Self-check logika tanpa Google: `node apps-script/test-local.mjs`.
