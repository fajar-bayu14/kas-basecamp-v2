import { bulanDariTanggal } from "./bulan.ts";
import type { KasPayload, Transaksi } from "./types";

export interface TransaksiBaris {
  transaksi: Transaksi;
  namaAnggota: string | null;
  bulanEfektif: string;
}

export interface Rekap {
  bulan: string;
  pemasukan: number;
  pengeluaran: number;
  saldoAwal: number;
  saldoAkhir: number;
  transaksi: TransaksiBaris[];
}

export function bulanEfektif(transaksi: Transaksi): string {
  if (transaksi.kategori === "KAS_BULANAN" && transaksi.periode) {
    return transaksi.periode;
  }
  return bulanDariTanggal(transaksi.tanggal);
}

export function hitungRekap(payload: KasPayload, bulan: string): Rekap {
  const namaPerAnggota = new Map(payload.anggota.map((a) => [a.id_anggota, a.nama]));
  let pemasukan = 0;
  let pengeluaran = 0;
  let saldoAwal = 0;
  const transaksi: TransaksiBaris[] = [];

  for (const item of payload.transaksi) {
    const bulanItem = bulanEfektif(item);
    const aktif = item.status !== "BATAL";
    const dampak = item.jenis === "MASUK" ? item.nominal : -item.nominal;

    if (aktif) {
      if (bulanItem < bulan) {
        saldoAwal += dampak;
      } else if (bulanItem === bulan) {
        if (item.jenis === "MASUK") pemasukan += item.nominal;
        else pengeluaran += item.nominal;
      }
    }

    if (bulanItem === bulan) {
      transaksi.push({
        transaksi: item,
        namaAnggota: item.id_anggota
          ? (namaPerAnggota.get(item.id_anggota) ?? null)
          : null,
        bulanEfektif: bulanItem,
      });
    }
  }

  transaksi.sort((a, b) => b.transaksi.tanggal.localeCompare(a.transaksi.tanggal));

  return {
    bulan,
    pemasukan,
    pengeluaran,
    saldoAwal,
    saldoAkhir: saldoAwal + pemasukan - pengeluaran,
    transaksi,
  };
}
