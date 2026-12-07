const POLA_BULAN = /^\d{4}-(0[1-9]|1[0-2])$/;

export function bulanSekarang(sekarang: Date = new Date()): string {
  return `${sekarang.getFullYear()}-${String(sekarang.getMonth() + 1).padStart(2, "0")}`;
}

export function bulanValid(input: string | string[] | undefined): string | null {
  const nilai = Array.isArray(input) ? input[0] : input;
  return nilai && POLA_BULAN.test(nilai) ? nilai : null;
}

export function parseBulan(
  input: string | string[] | undefined,
  sekarang: Date = new Date(),
): string {
  return bulanValid(input) ?? bulanSekarang(sekarang);
}

export function geserBulan(bulan: string, delta: number): string {
  const [tahun, angkaBulan] = bulan.split("-").map(Number);
  return bulanSekarang(new Date(tahun, angkaBulan - 1 + delta, 1));
}

export function bulanDariTanggal(tanggal: string): string {
  return tanggal.slice(0, 7);
}

export function formatBulan(bulan: string): string {
  const [tahun, angkaBulan] = bulan.split("-").map(Number);
  return new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric" }).format(
    new Date(tahun, angkaBulan - 1, 1),
  );
}
