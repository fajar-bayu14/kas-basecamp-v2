# kas-rekap Specification

## Purpose

Menampilkan rekap kas organisasi secara publik dan read-only dari data yang dikelola bot Telegram, sehingga anggota dapat melihat pemasukan, pengeluaran, dan saldo tanpa perlu akses ke spreadsheet.

## Requirements

### Requirement: Ringkasan kas bulanan

Sistem SHALL menampilkan, untuk bulan yang dipilih, total pemasukan, total pengeluaran, dan saldo akhir kas. Saldo akhir dihitung dari saldo awal periode ditambah pemasukan dikurangi pengeluaran.

#### Scenario: Bulan dengan transaksi

- **WHEN** pengguna membuka rekap sebuah bulan yang memiliki transaksi
- **THEN** sistem menampilkan total pemasukan, total pengeluaran, dan saldo akhir bulan tersebut

#### Scenario: Bulan tanpa transaksi

- **WHEN** pengguna memilih bulan yang tidak memiliki transaksi
- **THEN** sistem menampilkan pemasukan dan pengeluaran nol, serta saldo akhir yang sama dengan saldo awal bulan itu

### Requirement: Perhitungan iuran berdasarkan periode

Sistem SHALL menghitung transaksi kategori `KAS_BULANAN` pada bulan yang ditunjuk kolom `periode`, bukan bulan `tanggal`. Transaksi kategori lain dihitung pada bulan `tanggal`.

#### Scenario: Iuran dibayar di bulan berbeda

- **WHEN** transaksi `KAS_BULANAN` bertanggal Januari memiliki `periode` Desember
- **THEN** nilainya masuk ke rekap Desember, bukan Januari

#### Scenario: Iuran dibayar di muka

- **WHEN** satu transaksi `KAS_BULANAN` mencakup lebih dari satu bulan
- **THEN** nilainya dihitung pada bulan `periode` yang tercatat dan tidak menggandakan bulan lain

### Requirement: Transaksi dibatalkan dikecualikan dari total

Sistem SHALL mengecualikan transaksi berstatus `BATAL` dari semua perhitungan total, tetapi tetap menampilkannya di daftar transaksi dengan penanda batal.

#### Scenario: Transaksi berstatus BATAL

- **WHEN** sebuah transaksi berstatus `BATAL` berada pada bulan yang ditampilkan
- **THEN** transaksi itu tidak memengaruhi total pemasukan, total pengeluaran, maupun saldo
- **AND** transaksi tetap muncul di daftar dengan penanda "Dibatalkan"

### Requirement: Daftar transaksi bulanan

Sistem SHALL menampilkan daftar transaksi pada bulan terpilih beserta tanggal, kategori, nama anggota (jika ada), keterangan, jenis, dan nominal.

#### Scenario: Menampilkan daftar transaksi

- **WHEN** pengguna memilih sebuah bulan
- **THEN** sistem menampilkan transaksi bulan itu, diurutkan dari tanggal terbaru

#### Scenario: Pengeluaran tanpa anggota

- **WHEN** transaksi berkategori `PENGELUARAN` tidak memiliki `id_anggota`
- **THEN** sistem menampilkan transaksi tanpa nama anggota dan tanpa error

### Requirement: Filter bulan

Sistem SHALL menyediakan pilihan bulan dan tahun untuk melihat rekap. Tanpa pilihan, sistem menampilkan bulan berjalan.

#### Scenario: Buka halaman tanpa memilih bulan

- **WHEN** pengguna membuka halaman rekap tanpa parameter bulan
- **THEN** sistem menampilkan rekap bulan berjalan

### Requirement: Data pribadi tidak ditampilkan

Sistem SHALL menampilkan anggota hanya dengan nama, status, dan tanggal gabung. `nomor_hp` MUST NOT dikirim ke browser maupun ditampilkan di halaman mana pun.

#### Scenario: Halaman anggota dirender

- **WHEN** data anggota diterima dari sumber data
- **THEN** `nomor_hp` tidak ada di data yang diterima browser dan tidak tampil di halaman

### Requirement: Sumber data dan penanganan kegagalan

Sistem SHALL mengambil data dari endpoint JSON Google Apps Script. Bila endpoint tidak dapat dihubungi atau mengembalikan data tidak valid, sistem SHALL menampilkan pesan kesalahan dan MUST NOT menampilkan angka rekap yang menyesatkan.

#### Scenario: Endpoint gagal

- **WHEN** endpoint data tidak dapat dihubungi atau mengembalikan respons tidak valid
- **THEN** sistem menampilkan pesan kesalahan dan tidak menampilkan total rekap

### Requirement: Hanya-baca

Sistem MUST NOT menyediakan kontrol atau aksi yang mengubah data kas, anggota, maupun spreadsheet.

#### Scenario: Interaksi pengguna

- **WHEN** pengguna berinteraksi dengan halaman mana pun
- **THEN** tidak ada aksi yang mengubah data di spreadsheet
