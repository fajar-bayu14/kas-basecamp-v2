import { Suspense } from "react";
import { bulanValid } from "@/lib/bulan";
import { bulanBerjalan, getKasData } from "@/lib/data";
import { parseKategori } from "@/lib/params";
import {
  hitungRekap,
  kelompokKategori,
  opsiKategoriPerJenis,
  transaksiPerJenis,
} from "@/lib/rekap";
import { FilterBar } from "./components/filter-bar";
import { SummaryCards } from "./components/summary-cards";
import { TabelTransaksi } from "./components/tabel-transaksi";
import { ErrorBox, RekapSkeleton } from "./ui";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default function Home({ searchParams }: { searchParams: SearchParams }) {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:py-8">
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
  const kategoriMasuk = parseKategori(params.masuk);
  const kategoriKeluar = parseKategori(params.keluar);
  const hasil = await getKasData();

  if (!hasil.ok) {
    return (
      <div className="mt-6">
        <ErrorBox pesan={hasil.error} />
      </div>
    );
  }

  const rekap = hitungRekap(hasil.data, bulan);
  const kategori = kelompokKategori(rekap);
  const { masuk, keluar, totalMasuk, totalKeluar } = transaksiPerJenis(
    rekap.transaksi,
    { masuk: kategoriMasuk, keluar: kategoriKeluar },
  );
  const opsiKategori = opsiKategoriPerJenis(rekap.transaksi, {
    masuk: kategoriMasuk,
    keluar: kategoriKeluar,
  });

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Rekap Kas</h1>
        <p className="mt-1 text-sm text-muted">
          Transparansi pemasukan, pengeluaran, dan saldo kas organisasi.
        </p>
      </div>
      <FilterBar bulan={bulan} />
      <SummaryCards rekap={rekap} kategori={kategori} />
      <TabelTransaksi
        judul="Pemasukan"
        baris={masuk}
        subtotal={totalMasuk}
        arah="masuk"
        kunci={`${bulan}-${kategoriMasuk ?? "semua"}-masuk`}
        bulan={bulan}
        kategori={kategoriMasuk}
        kategoriLain={kategoriKeluar}
        opsiKategori={opsiKategori.masuk}
      />
      <TabelTransaksi
        judul="Pengeluaran"
        baris={keluar}
        subtotal={totalKeluar}
        arah="keluar"
        kunci={`${bulan}-${kategoriKeluar ?? "semua"}-keluar`}
        bulan={bulan}
        kategori={kategoriKeluar}
        kategoriLain={kategoriMasuk}
        opsiKategori={opsiKategori.keluar}
      />
    </div>
  );
}
