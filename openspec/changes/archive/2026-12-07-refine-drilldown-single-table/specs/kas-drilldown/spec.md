# Spec Delta

## MODIFIED Requirements

### Requirement: Filter bar

Sistem SHALL menyediakan filter bulan dan kategori yang langsung diterapkan saat nilainya berubah, tanpa tombol konfirmasi, serta tautan "Reset filter" yang mengembalikan tampilan ke bulan berjalan tanpa kategori terpilih.

#### Scenario: Filter bulan berubah

- **WHEN** pengguna memilih bulan lain pada filter
- **THEN** tampilan langsung memuat rekap bulan tersebut tanpa menekan tombol tambahan

#### Scenario: Filter kategori berubah

- **WHEN** pengguna memilih kategori pada filter
- **THEN** kategori tersebut langsung terbuka di tabel

#### Scenario: Reset filter

- **WHEN** pengguna mengklik "Reset filter"
- **THEN** sistem kembali ke bulan berjalan tanpa filter kategori

### Requirement: Baris kategori dapat dibuka

Sistem SHALL menampilkan kategori dan transaksi bulan terpilih dalam satu tabel yang sama. Baris kategori MUST dapat diklik, memiliki hover highlight, chevron, dan atribut `aria-expanded`; transaksi anak MUST muncul sebagai baris tabel di bawah kategori tersebut, bukan tabel terpisah.

#### Scenario: Membuka kategori

- **WHEN** pengguna mengaktifkan baris kategori
- **THEN** transaksi kategori itu muncul sebagai baris tambahan di tabel yang sama dan `aria-expanded` bernilai true

#### Scenario: Menutup kategori

- **WHEN** pengguna mengaktifkan kembali baris kategori yang terbuka
- **THEN** baris transaksi anaknya hilang dari tabel dan `aria-expanded` bernilai false

### Requirement: Rincian inline tanpa placeholder

Sistem SHALL menampilkan transaksi anak sebagai baris di tabel yang sama saat kategori dibuka. Bila kategori tidak memiliki transaksi anak, sistem SHALL menampilkan baris "Tidak ada rincian" dan MUST NOT menampilkan angka placeholder.

#### Scenario: Kategori tanpa rincian

- **WHEN** pengguna membuka kategori yang tidak punya transaksi anak
- **THEN** sistem menampilkan baris "Tidak ada rincian" di tabel tanpa angka placeholder

### Requirement: Responsif ponsel dan desktop

Sistem SHALL menampilkan layout yang terbaca pada lebar ponsel maupun desktop, tanpa scroll horizontal pada ponsel. Tabel MUST memakai kolom yang cukup sempit di ponsel dengan menggabungkan nama anggota ke kolom uraian.

#### Scenario: Tampilan ponsel

- **WHEN** halaman dibuka pada lebar 375px
- **THEN** kartu ringkasan ditumpuk, tabel menampilkan tiga kolom (tanggal, uraian, nominal), dan tidak ada scroll horizontal
