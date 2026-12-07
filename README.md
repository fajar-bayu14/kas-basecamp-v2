# Kas BC Telegram — Web Rekap

Halaman publik read-only untuk menampilkan rekap kas organisasi: pemasukan, pengeluaran, saldo per bulan, daftar transaksi, dan daftar anggota. Data berasal dari endpoint JSON Google Apps Script; input kas tetap lewat bot Telegram.

## Menjalankan lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

Tanpa environment variable, web memakai data contoh di `data/mock.json`.

## Environment variable

| Nama | Wajib | Keterangan |
| --- | --- | --- |
| `APPS_SCRIPT_URL` | tidak | URL web app Apps Script (`doGet`) yang mengembalikan JSON. Kosong = pakai mock. |

```bash
APPS_SCRIPT_URL="https://script.google.com/macros/s/xxx/exec" npm run dev
```

Kontrak JSON lengkap ada di `openspec/changes/web-rekap-kas/design.md`. Ringkasnya:

```json
{
  "generated_at": "2026-12-07T10:00:00Z",
  "anggota": [
    { "id_anggota": "AGT-001", "nama": "Budi", "status": "AKTIF", "tanggal_gabung": "2025-01-15", "catatan": null }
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
    }
  ]
}
```

`nomor_hp` tidak boleh ada di respons. Web juga hanya memetakan field yang diizinkan.

## Test dan build

```bash
npm test
npm run build
```

## Deploy ke Vercel

1. Import repo ini di Vercel.
2. Set environment variable `APPS_SCRIPT_URL` (Production dan Preview).
3. Deploy.

Deploy ulang tidak diperlukan saat data berubah; halaman memakai cache `cacheLife('minutes')` dan diperbarui otomatis.
