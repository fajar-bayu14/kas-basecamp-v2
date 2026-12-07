import { formatRupiah, formatTanggal } from "@/lib/format";
import { labelKategori } from "@/lib/label";
import type { TransaksiBaris } from "@/lib/rekap";
import { FilterKategori } from "./filter-kategori";

interface Props {
  judul: string;
  baris: TransaksiBaris[];
  subtotal: number;
  arah: "masuk" | "keluar";
  kunci: string;
  bulan: string;
  kategori: string | null;
  kategoriLain: string | null;
  opsiKategori: string[];
}

export function TabelTransaksi({
  judul,
  baris,
  subtotal,
  arah,
  kunci,
  bulan,
  kategori,
  kategoriLain,
  opsiKategori,
}: Props) {
  const warna = arah === "masuk" ? "text-success-text" : "text-warning-text";
  const tanda = arah === "masuk" ? "+" : "-";

  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-3 py-3">
        <div className="flex items-baseline gap-2">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-ink">
            {judul}
          </h2>
          <span className="text-xs text-muted">
            {baris.length} transaksi
          </span>
        </div>
        <FilterKategori
          bulan={bulan}
          arah={arah}
          kategori={kategori}
          kategoriLain={kategoriLain}
          opsiKategori={opsiKategori}
          label={judul}
        />
      </div>
      <table className="w-full text-sm">
        <caption className="sr-only">{judul}</caption>
        <thead>
          <tr className="text-left text-xs uppercase tracking-wide text-muted">
            <th scope="col" className="px-3 py-2 font-medium">
              Tanggal
            </th>
            <th scope="col" className="px-3 py-2 font-medium">
              Uraian
            </th>
            <th scope="col" className="px-3 py-2 text-right font-medium">
              Nominal
            </th>
          </tr>
        </thead>
        <tbody key={kunci} className="fade-in divide-y divide-line">
          {baris.length === 0 ? (
            <tr>
              <td colSpan={3} className="px-3 py-6 text-center text-muted">
                {kategori
                  ? "Tidak ada transaksi untuk kategori ini."
                  : "Tidak ada transaksi."}
              </td>
            </tr>
          ) : (
            baris.map(({ transaksi, namaAnggota }) => {
              const batal = transaksi.status === "BATAL";
              return (
                <tr key={transaksi.id_transaksi}>
                  <td className="whitespace-nowrap px-3 py-2 text-muted">
                    {formatTanggal(transaksi.tanggal)}
                  </td>
                  <td className="px-3 py-2">
                    <span
                      className={`block ${
                        batal ? "text-muted line-through" : "text-ink"
                      }`}
                    >
                      {labelKategori(transaksi.kategori)} ·{" "}
                      {transaksi.keterangan ?? "-"}
                    </span>
                    <span className="block text-xs text-muted">
                      {namaAnggota ?? "Tanpa anggota"}
                      {batal ? " · Dibatalkan" : ""}
                    </span>
                  </td>
                  <td
                    className={`whitespace-nowrap px-3 py-2 text-right tabular-nums ${
                      batal ? "text-muted line-through" : warna
                    }`}
                  >
                    {tanda}
                    {formatRupiah(transaksi.nominal)}
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
        <tfoot>
          {baris.length > 0 && (
            <tr className="border-t border-line bg-canvas">
              <td
                colSpan={2}
                className="px-3 py-2 text-right text-xs font-medium uppercase tracking-wide text-muted"
              >
                {kategori ? `Subtotal (${labelKategori(kategori)})` : "Subtotal"}
              </td>
              <td
                className={`whitespace-nowrap px-3 py-2 text-right font-semibold tabular-nums ${warna}`}
              >
                {tanda}
                {formatRupiah(subtotal)}
              </td>
            </tr>
          )}
        </tfoot>
      </table>
    </section>
  );
}
