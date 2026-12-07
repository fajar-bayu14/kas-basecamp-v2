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

export interface KategoriRingkas {
  kategori: string;
  jumlah: number;
  totalMasuk: number;
  totalKeluar: number;
  total: number;
  porsi: number;
}

const URUTAN_KATEGORI = [
  "KAS_BULANAN",
  "SETORAN_ANGGOTA",
  "SALDO_AWAL",
  "PENGELUARAN",
  "LAIN",
];

function urutanKategori(kategori: string): number {
  const indeks = URUTAN_KATEGORI.indexOf(kategori);
  return indeks === -1 ? URUTAN_KATEGORI.length : indeks;
}

export function kelompokKategori(rekap: Rekap): KategoriRingkas[] {
  const peta = new Map<
    string,
    { jumlah: number; totalMasuk: number; totalKeluar: number }
  >();

  for (const { transaksi } of rekap.transaksi) {
    const data = peta.get(transaksi.kategori) ?? {
      jumlah: 0,
      totalMasuk: 0,
      totalKeluar: 0,
    };
    data.jumlah += 1;
    if (transaksi.status !== "BATAL") {
      if (transaksi.jenis === "MASUK") data.totalMasuk += transaksi.nominal;
      else data.totalKeluar += transaksi.nominal;
    }
    peta.set(transaksi.kategori, data);
  }

  return [...peta.entries()]
    .map(([kategori, data]) => {
      const pembagi =
        data.totalMasuk > 0 ? rekap.pemasukan : rekap.pengeluaran;
      const nilai = data.totalMasuk > 0 ? data.totalMasuk : data.totalKeluar;
      return {
        kategori,
        ...data,
        total: data.totalMasuk - data.totalKeluar,
        porsi: pembagi > 0 ? nilai / pembagi : 0,
      };
    })
    .sort(
      (a, b) =>
        urutanKategori(a.kategori) - urutanKategori(b.kategori) ||
        a.kategori.localeCompare(b.kategori),
    );
}

export interface FilterKategoriJenis {
  masuk?: string | null;
  keluar?: string | null;
}

export interface TransaksiPerJenis {
  masuk: TransaksiBaris[];
  keluar: TransaksiBaris[];
  totalMasuk: number;
  totalKeluar: number;
}

export function opsiKategoriPerJenis(
  daftar: TransaksiBaris[],
  terpilih?: FilterKategoriJenis,
): { masuk: string[]; keluar: string[] } {
  const setMasuk = new Set<string>();
  const setKeluar = new Set<string>();

  for (const { transaksi } of daftar) {
    if (transaksi.jenis === "MASUK") setMasuk.add(transaksi.kategori);
    else setKeluar.add(transaksi.kategori);
  }

  if (terpilih?.masuk) setMasuk.add(terpilih.masuk);
  if (terpilih?.keluar) setKeluar.add(terpilih.keluar);

  const urutkan = (items: Set<string>) =>
    [...items].sort(
      (a, b) => urutanKategori(a) - urutanKategori(b) || a.localeCompare(b),
    );

  return {
    masuk: urutkan(setMasuk),
    keluar: urutkan(setKeluar),
  };
}

export function transaksiPerJenis(
  daftar: TransaksiBaris[],
  filter: FilterKategoriJenis = {},
): TransaksiPerJenis {
  const masuk: TransaksiBaris[] = [];
  const keluar: TransaksiBaris[] = [];
  let totalMasuk = 0;
  let totalKeluar = 0;

  for (const baris of [...daftar].sort((a, b) =>
    b.transaksi.tanggal.localeCompare(a.transaksi.tanggal),
  )) {
    const { transaksi } = baris;
    if (transaksi.jenis === "MASUK") {
      if (filter.masuk && transaksi.kategori !== filter.masuk) continue;
      masuk.push(baris);
      if (transaksi.status !== "BATAL") totalMasuk += transaksi.nominal;
    } else {
      if (filter.keluar && transaksi.kategori !== filter.keluar) continue;
      keluar.push(baris);
      if (transaksi.status !== "BATAL") totalKeluar += transaksi.nominal;
    }
  }

  return { masuk, keluar, totalMasuk, totalKeluar };
}
