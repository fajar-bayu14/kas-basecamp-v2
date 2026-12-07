import Link from "next/link";
import { Suspense } from "react";
import { bulanValid, formatBulan, geserBulan } from "@/lib/bulan";
import { bulanBerjalan, getKasData } from "@/lib/data";
import { formatRupiah, formatTanggal } from "@/lib/format";
import { hitungRekap } from "@/lib/rekap";
import { ErrorBox, RekapSkeleton } from "./ui";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

const LABEL_KATEGORI: Record<string, string> = {
  SETORAN_ANGGOTA: "Setoran Anggota",
  KAS_BULANAN: "Kas Bulanan",
  PENGELUARAN: "Pengeluaran",
  SALDO_AWAL: "Saldo Awal",
  LAIN: "Lainnya",
};

function labelKategori(kategori: string): string {
  return LABEL_KATEGORI[kategori] ?? kategori;
}

export default function Home({ searchParams }: { searchParams: SearchParams }) {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">Rekap Kas</h1>
      <p className="mt-1 text-sm text-zinc-600">
        Transparansi pemasukan, pengeluaran, dan saldo kas organisasi.
      </p>
      <Suspense
        fallback={
          <div className="mt-6">
            <RekapSkeleton />
          </div>
        }
      >
        <RekapContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function RekapContent({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const bulan = bulanValid(params.bulan) ?? (await bulanBerjalan());
  const hasil = await getKasData();

  if (!hasil.ok) {
    return (
      <div className="mt-6">
        <ErrorBox pesan={hasil.error} />
      </div>
    );
  }

  const rekap = hitungRekap(hasil.data, bulan);

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center gap-2">
        <Link
          href={`/?bulan=${geserBulan(bulan, -1)}`}
          className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm hover:bg-zinc-100"
        >
          ← Sebelumnya
        </Link>
        <form method="get" className="flex items-center gap-2">
          <label htmlFor="bulan" className="sr-only">
            Pilih bulan
          </label>
          <input
            id="bulan"
            type="month"
            name="bulan"
            defaultValue={bulan}
            className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded-md bg-zinc-900 px-3 py-2 text-sm font-medium text-white hover:bg-zinc-700"
          >
            Tampilkan
          </button>
        </form>
        <Link
          href={`/?bulan=${geserBulan(bulan, 1)}`}
          className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm hover:bg-zinc-100"
        >
          Berikutnya →
        </Link>
        <span className="ml-auto text-sm font-medium text-zinc-700">
          {formatBulan(bulan)}
        </span>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <Kartu judul="Pemasukan" nilai={formatRupiah(rekap.pemasukan)} kelas="text-emerald-700" />
        <Kartu judul="Pengeluaran" nilai={formatRupiah(rekap.pengeluaran)} kelas="text-red-700" />
        <Kartu judul="Saldo Akhir" nilai={formatRupiah(rekap.saldoAkhir)} kelas="text-zinc-900" />
      </div>

      <p className="mt-2 text-xs text-zinc-500">
        Saldo awal bulan: {formatRupiah(rekap.saldoAwal)}
      </p>

      <div className="mt-6 overflow-x-auto rounded-lg border border-zinc-200 bg-white">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-zinc-50 text-left text-xs uppercase tracking-wide text-zinc-500">
            <tr>
              <th className="px-3 py-2 font-medium">Tanggal</th>
              <th className="px-3 py-2 font-medium">Kategori</th>
              <th className="px-3 py-2 font-medium">Anggota</th>
              <th className="px-3 py-2 font-medium">Keterangan</th>
              <th className="px-3 py-2 text-right font-medium">Nominal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {rekap.transaksi.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-3 py-8 text-center text-zinc-500">
                  Belum ada transaksi pada bulan ini.
                </td>
              </tr>
            ) : (
              rekap.transaksi.map(({ transaksi, namaAnggota }) => {
                const batal = transaksi.status === "BATAL";
                const masuk = transaksi.jenis === "MASUK";
                return (
                  <tr key={transaksi.id_transaksi} className={batal ? "bg-zinc-50 text-zinc-400" : ""}>
                    <td className="whitespace-nowrap px-3 py-2">
                      {formatTanggal(transaksi.tanggal)}
                    </td>
                    <td className="px-3 py-2">
                      {labelKategori(transaksi.kategori)}
                      {batal && (
                        <span className="ml-2 rounded bg-zinc-200 px-1.5 py-0.5 text-xs font-medium text-zinc-600">
                          Dibatalkan
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2">{namaAnggota ?? "-"}</td>
                    <td className={`px-3 py-2 ${batal ? "line-through" : ""}`}>
                      {transaksi.keterangan ?? "-"}
                    </td>
                    <td
                      className={`whitespace-nowrap px-3 py-2 text-right font-medium ${
                        batal ? "line-through" : masuk ? "text-emerald-700" : "text-red-700"
                      }`}
                    >
                      {masuk ? "+" : "-"}
                      {formatRupiah(transaksi.nominal)}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Kartu({ judul, nilai, kelas }: { judul: string; nilai: string; kelas: string }) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4">
      <p className="text-xs uppercase tracking-wide text-zinc-500">{judul}</p>
      <p className={`mt-1 text-xl font-semibold ${kelas}`}>{nilai}</p>
    </div>
  );
}
