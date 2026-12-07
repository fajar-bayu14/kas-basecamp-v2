# Spec Delta

## Purpose

Menyediakan navigasi eksplorasi bertingkat pada rekap kas — dari ringkasan bulan ke kategori hingga transaksi — dengan state URL yang bisa dibagikan dan tetap nyaman di ponsel maupun desktop.

## ADDED Requirements

### Requirement: Breadcrumb navigasi

Sistem SHALL menampilkan breadcrumb yang menunjukkan jalur scope aktif (Rekap Kas → bulan → kategori) dan setiap level leluhur MUST dapat diklik untuk kembali ke scope tersebut.

#### Scenario: Breadcrumb saat kategori dibuka

- **WHEN** pengguna membuka drill kategori pada bulan Desember 2026
- **THEN** breadcrumb menampilkan "Rekap Kas / Desember 2026 / <Kategori>"
- **AND** tautan "Rekap Kas" dan "Desember 2026" dapat diklik

#### Scenario: Kembali lewat breadcrumb

- **WHEN** pengguna mengklik level leluhur pada breadcrumb
- **THEN** sistem menampilkan scope level tersebut dan menghapus parameter drill yang lebih dalam

### Requirement: Filter bar

Sistem SHALL menyediakan filter bulan dan kategori serta tautan "Reset filter" yang mengembalikan tampilan ke bulan berjalan tanpa kategori terpilih.

#### Scenario: Reset filter

- **WHEN** pengguna mengklik "Reset filter"
- **THEN** sistem kembali ke bulan berjalan tanpa filter kategori

### Requirement: Ringkasan scope dengan porsi

Sistem SHALL menampilkan tiga kartu ringkasan (pemasukan, pengeluaran, saldo) untuk scope aktif, dan SHALL menampilkan porsi setiap kategori terhadap total jenisnya bila data tersedia.

#### Scenario: Porsi kategori

- **WHEN** scope bulan ditampilkan
- **THEN** setiap kategori pemasukan menampilkan persentase terhadap total pemasukan bulan itu

### Requirement: Baris kategori dapat dibuka

Sistem SHALL menampilkan transaksi bulan terpilih sebagai baris kategori yang dapat dibuka. Setiap baris MUST berupa tautan seluruh baris dengan hover highlight, chevron, dan atribut `aria-expanded`.

#### Scenario: Membuka kategori

- **WHEN** pengguna mengaktifkan baris kategori
- **THEN** rincian transaksi kategori itu ditampilkan inline dan `aria-expanded` bernilai true

### Requirement: Rincian inline tanpa placeholder

Sistem SHALL menampilkan transaksi anak secara inline saat kategori dibuka. Bila kategori tidak memiliki transaksi anak, sistem SHALL menampilkan "Tidak ada rincian" dan MUST NOT menampilkan angka placeholder.

#### Scenario: Kategori tanpa rincian

- **WHEN** pengguna membuka kategori yang tidak punya transaksi anak
- **THEN** sistem menampilkan "Tidak ada rincian" tanpa angka placeholder

### Requirement: State URL shareable

Sistem SHALL menyimpan scope drill (bulan dan kategori) di URL query params sehingga tautan dapat dibagikan dan tombol back mengembalikan scope sebelumnya.

#### Scenario: Membagikan tautan drill

- **WHEN** pengguna membuka URL dengan `?bulan=2026-12&kategori=KAS_BULANAN`
- **THEN** sistem menampilkan bulan Desember 2026 dengan kategori Kas Bulanan terbuka

#### Scenario: Tombol back

- **WHEN** pengguna menekan tombol back setelah membuka kategori
- **THEN** sistem kembali ke scope sebelumnya tanpa kategori terbuka

### Requirement: Responsif ponsel dan desktop

Sistem SHALL menampilkan layout yang terbaca pada lebar ponsel maupun desktop, tanpa scroll horizontal pada ponsel.

#### Scenario: Tampilan ponsel

- **WHEN** halaman dibuka pada lebar 375px
- **THEN** kartu ringkasan ditumpuk, rincian tampil sebagai disclosure, dan tidak ada scroll horizontal

### Requirement: Angka rata kanan

Sistem SHALL meratakan kolom angka ke kanan dan memakai `tabular-nums` agar digit sejajar.

#### Scenario: Kolom nominal

- **WHEN** baris kategori atau rincian transaksi ditampilkan
- **THEN** kolom nominal rata kanan dengan lebar digit tetap

### Requirement: Animasi menghormati reduced motion

Sistem SHALL memakai animasi untuk transisi dan expand/collapse, dan MUST menonaktifkan atau mereduksi animasi gerak saat pengguna mengaktifkan `prefers-reduced-motion: reduce`.

#### Scenario: Reduced motion

- **WHEN** pengguna mengaktifkan prefers-reduced-motion
- **THEN** transisi expand/collapse tampil tanpa animasi gerak

### Requirement: Aksesibilitas WCAG AA

Sistem SHALL memenuhi kontras teks WCAG AA (minimal 4.5:1), menampilkan focus state yang terlihat, dan memberi `aria-label` pada kontrol yang hanya berupa ikon.

#### Scenario: Kontrol ikon

- **WHEN** sebuah kontrol hanya menampilkan ikon
- **THEN** kontrol memiliki nama aksesibel lewat `aria-label`

#### Scenario: Fokus keyboard

- **WHEN** pengguna menavigasi dengan keyboard
- **THEN** setiap kontrol yang dapat difokus menampilkan focus state yang terlihat
