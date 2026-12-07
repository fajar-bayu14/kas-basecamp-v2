# kas-data-api Specification

## Purpose

Menyediakan endpoint JSON read-only dari spreadsheet kas agar web dapat menampilkan data nyata tanpa akses langsung ke spreadsheet.

## Requirements

### Requirement: Endpoint JSON read-only

Sistem SHALL menyediakan `doGet` yang mengembalikan JSON berisi `generated_at`, `anggota`, dan `transaksi`. Endpoint MUST hanya membaca data dan MUST NOT mengubah spreadsheet.

#### Scenario: Permintaan data berhasil

- **WHEN** klien mengirim GET ke URL web app
- **THEN** sistem mengembalikan JSON dengan `generated_at`, array `anggota`, dan array `transaksi`

#### Scenario: Sheet tidak ditemukan

- **WHEN** sheet `Anggota` atau `Transaksi` tidak ada
- **THEN** sistem mengembalikan JSON berisi pesan kesalahan dan tidak mengembalikan data sebagian

### Requirement: Anggota tanpa data pribadi

Sistem SHALL mengembalikan anggota hanya dengan `id_anggota`, `nama`, `status`, `tanggal_gabung`, dan `catatan`. `nomor_hp` MUST NOT muncul di respons.

#### Scenario: Nomor HP tidak ikut

- **WHEN** sheet Anggota memiliki kolom `nomor_hp`
- **THEN** respons anggota tidak memuat field `nomor_hp`

### Requirement: Normalisasi transaksi

Sistem SHALL mengembalikan `nominal` sebagai angka, `jenis` hanya `MASUK` atau `KELUAR`, `tanggal` berformat `YYYY-MM-DD`, dan `periode` berformat `YYYY-MM` atau null.

#### Scenario: Cell tanggal berupa Date

- **WHEN** cell tanggal berisi objek Date dari spreadsheet
- **THEN** sistem mengembalikan tanggal berformat `YYYY-MM-DD` pada zona waktu script

#### Scenario: Nominal tidak valid

- **WHEN** cell nominal tidak dapat dibaca sebagai angka
- **THEN** sistem mengembalikan kesalahan yang menyebut nomor baris dan field `nominal`

### Requirement: Nilai kosong memiliki default aman

Sistem SHALL memakai `AKTIF` untuk `status` kosong dan `LAIN` untuk `kategori` kosong, serta SHALL mengembalikan null untuk `keterangan`, `periode`, dan `catatan` yang kosong.

#### Scenario: Status kosong

- **WHEN** cell status transaksi kosong
- **THEN** respons memakai status `AKTIF`

### Requirement: Kolom dibaca berdasarkan nama header

Sistem SHALL memetakan kolom berdasarkan nama header baris pertama, bukan posisi tetap.

#### Scenario: Urutan kolom berubah

- **WHEN** kolom `nominal` dipindah ke posisi lain di sheet
- **THEN** data transaksi tetap terbaca benar

### Requirement: Akses publik read-only

Web app SHALL dapat diakses tanpa sesi Google (akses "Anyone") agar server web dapat mengambil data, dan MUST NOT menyediakan operasi tulis.

#### Scenario: Permintaan anonim

- **WHEN** klien tanpa sesi Google mengirim GET ke URL `/exec`
- **THEN** sistem mengembalikan JSON data kas
