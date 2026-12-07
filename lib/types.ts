export type JenisTransaksi = "MASUK" | "KELUAR";

export interface Anggota {
  id_anggota: string;
  nama: string;
  status: string;
  tanggal_gabung: string | null;
  catatan: string | null;
}

export interface Transaksi {
  id_transaksi: string;
  tanggal: string;
  jenis: JenisTransaksi;
  nominal: number;
  id_anggota: string | null;
  kategori: string;
  keterangan: string | null;
  periode: string | null;
  status: string;
}

export interface KasPayload {
  generated_at: string | null;
  anggota: Anggota[];
  transaksi: Transaksi[];
}
