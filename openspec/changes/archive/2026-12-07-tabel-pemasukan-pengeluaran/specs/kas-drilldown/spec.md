# Spec Delta

## ADDED Requirements

### Requirement: Tabel pemasukan dan pengeluaran terpisah

Sistem SHALL menampilkan transaksi bulan terpilih dalam dua tabel terpisah: pemasukan (jenis `MASUK`) dan pengeluaran (jenis `KELUAR`). Setiap tabel MUST menampilkan seluruh transaksi jenisnya tanpa collapse dan MUST menampilkan subtotal jenis.

#### Scenario: Menampilkan kedua tabel

- **WHEN** rekap bulan dibuka
- **THEN** tabel pemasukan menampilkan transaksi `MASUK` dan tabel pengeluaran menampilkan transaksi `KELUAR`
- **AND** setiap tabel menampilkan subtotal

#### Scenario: Salah satu jenis kosong

- **WHEN** bulan tidak memiliki transaksi pengeluaran
- **THEN** tabel pengeluaran menampilkan "Tidak ada transaksi" tanpa subtotal palsu

### Requirement: Transaksi dibatalkan tetap tampil

Sistem SHALL menampilkan transaksi berstatus `BATAL` di tabel jenisnya dengan penanda "Dibatalkan", dan MUST NOT menghitungnya di subtotal.

#### Scenario: Transaksi BATAL

- **WHEN** transaksi berstatus `BATAL` berada di bulan terpilih
- **THEN** baris tetap tampil dengan penanda "Dibatalkan"
- **AND** nominalnya tidak masuk subtotal

## MODIFIED Requirements

### Requirement: Filter bar

Sistem SHALL menyediakan filter bulan dan kategori yang langsung diterapkan saat nilainya berubah, tanpa tombol konfirmasi, serta tautan "Reset filter" yang mengembalikan tampilan ke bulan berjalan tanpa kategori terpilih. Filter kategori MUST menyaring baris di kedua tabel.

#### Scenario: Filter bulan berubah

- **WHEN** pengguna memilih bulan lain pada filter
- **THEN** tampilan langsung memuat rekap bulan tersebut tanpa menekan tombol tambahan

#### Scenario: Filter kategori berubah

- **WHEN** pengguna memilih kategori pada filter
- **THEN** kedua tabel hanya menampilkan transaksi kategori tersebut

#### Scenario: Reset filter

- **WHEN** pengguna mengklik "Reset filter"
- **THEN** sistem kembali ke bulan berjalan tanpa filter kategori

### Requirement: Ringkasan scope dengan porsi

Sistem SHALL menampilkan tiga kartu ringkasan (pemasukan, pengeluaran, saldo) untuk bulan terpilih, dan SHALL menampilkan kategori penyumbang terbesar beserta porsinya terhadap total jenisnya bila data tersedia.

#### Scenario: Porsi kategori

- **WHEN** bulan memiliki transaksi pemasukan
- **THEN** kartu pemasukan menampilkan kategori penyumbang terbesar dan persentasenya

### Requirement: State URL shareable

Sistem SHALL menyimpan bulan dan filter kategori di URL query params sehingga tautan dapat dibagikan dan tombol back mengembalikan filter sebelumnya.

#### Scenario: Membagikan tautan drill

- **WHEN** pengguna membuka URL dengan `?bulan=2026-12&kategori=KAS_BULANAN`
- **THEN** kedua tabel menampilkan bulan Desember 2026 yang disaring kategori Kas Bulanan

#### Scenario: Tombol back

- **WHEN** pengguna menekan tombol back setelah mengubah filter
- **THEN** sistem kembali ke filter sebelumnya

### Requirement: Responsif ponsel dan desktop

Sistem SHALL menampilkan dua tabel yang terbaca pada lebar ponsel maupun desktop, tanpa scroll horizontal pada ponsel. Setiap tabel MUST memakai tiga kolom (tanggal, uraian, nominal) di ponsel dengan kategori dan nama anggota menyatu di kolom uraian.

#### Scenario: Tampilan ponsel

- **WHEN** halaman dibuka pada lebar 375px
- **THEN** kartu ringkasan ditumpuk, kedua tabel tampil dengan tiga kolom, dan tidak ada scroll horizontal

### Requirement: Animasi menghormati reduced motion

Sistem SHALL memakai transisi halus saat tabel berubah karena filter, dan MUST menonaktifkan atau mereduksi animasi gerak saat pengguna mengaktifkan `prefers-reduced-motion: reduce`.

#### Scenario: Reduced motion

- **WHEN** pengguna mengaktifkan prefers-reduced-motion
- **THEN** perubahan tabel tampil tanpa animasi gerak

## REMOVED Requirements

### Requirement: Breadcrumb navigasi

**Reason**: Tidak ada lagi drill-down; navigasi cukup lewat filter bulan dan kategori.

**Migration**: Gunakan filter bar; tautan `?bulan=` tetap bisa dibagikan.

### Requirement: Baris kategori dapat dibuka

**Reason**: Diganti dua tabel datar tanpa collapse.

**Migration**: Semua transaksi langsung tampil di tabel jenisnya.

### Requirement: Rincian inline tanpa placeholder

**Reason**: Tidak ada lagi baris kategori yang di-expand.

**Migration**: Transaksi tampil langsung; tabel kosong menampilkan "Tidak ada transaksi".
