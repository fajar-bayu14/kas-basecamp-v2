const LABEL_KATEGORI: Record<string, string> = {
  SETORAN_ANGGOTA: "Setoran Anggota",
  KAS_BULANAN: "Kas Bulanan",
  PENGELUARAN: "Pengeluaran",
  SALDO_AWAL: "Saldo Awal",
  LAIN: "Lainnya",
};

export function labelKategori(kategori: string): string {
  return LABEL_KATEGORI[kategori] ?? kategori;
}
