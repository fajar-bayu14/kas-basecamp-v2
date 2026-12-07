export function parseKategori(
  input: string | string[] | undefined,
): string | null {
  const nilai = Array.isArray(input) ? input[0] : input;
  const terpilih = nilai?.trim();
  return terpilih ? terpilih : null;
}

export function hrefRekap(
  bulan: string,
  filter?: { masuk?: string | null; keluar?: string | null },
): string {
  const params = new URLSearchParams({ bulan });
  if (filter?.masuk) params.set("masuk", filter.masuk);
  if (filter?.keluar) params.set("keluar", filter.keluar);
  return `/?${params.toString()}`;
}
