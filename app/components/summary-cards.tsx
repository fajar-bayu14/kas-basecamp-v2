import { formatRupiah } from "@/lib/format";
import { labelKategori } from "@/lib/label";
import type { KategoriRingkas, Rekap } from "@/lib/rekap";
import { CountUp } from "./count-up";

interface Props {
  rekap: Rekap;
  kategori: KategoriRingkas[];
}

export function SummaryCards({ rekap, kategori }: Props) {
  const pemasukanTerbesar = kategori
    .filter((item) => item.totalMasuk > 0)
    .sort((a, b) => b.totalMasuk - a.totalMasuk)[0];
  const pengeluaranTerbesar = kategori
    .filter((item) => item.totalKeluar > 0)
    .sort((a, b) => b.totalKeluar - a.totalKeluar)[0];

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <Kartu
        judul="Pemasukan"
        nilai={rekap.pemasukan}
        warna="text-success-text"
        konteks={
          pemasukanTerbesar
            ? `${labelKategori(pemasukanTerbesar.kategori)} ${Math.round(pemasukanTerbesar.porsi * 100)}%`
            : "Belum ada pemasukan"
        }
      />
      <Kartu
        judul="Pengeluaran"
        nilai={rekap.pengeluaran}
        warna="text-warning-text"
        konteks={
          pengeluaranTerbesar
            ? `${labelKategori(pengeluaranTerbesar.kategori)} ${Math.round(pengeluaranTerbesar.porsi * 100)}%`
            : "Belum ada pengeluaran"
        }
      />
      <Kartu
        judul="Saldo Akhir"
        nilai={rekap.saldoAkhir}
        warna="text-ink"
        konteks={`Saldo awal ${formatRupiah(rekap.saldoAwal)}`}
      />
    </div>
  );
}

function Kartu({
  judul,
  nilai,
  warna,
  konteks,
}: {
  judul: string;
  nilai: number;
  warna: string;
  konteks: string;
}) {
  return (
    <div className="rounded-xl border border-line bg-surface p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-muted">
        {judul}
      </p>
      <p className={`mt-1 text-2xl font-semibold ${warna}`}>
        <CountUp value={nilai} />
      </p>
      <p className="mt-1 text-xs text-muted">{konteks}</p>
    </div>
  );
}
