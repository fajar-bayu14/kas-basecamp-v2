import { getKasData } from "@/lib/data";
import { formatTanggal } from "@/lib/format";
import { ErrorBox } from "../ui";

export default async function AnggotaPage() {
  const hasil = await getKasData();

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:py-8">
      <h1 className="text-2xl font-semibold tracking-tight">Anggota</h1>
      <p className="mt-1 text-sm text-muted">
        Daftar anggota kas. Data kontak tidak ditampilkan.
      </p>

      {!hasil.ok ? (
        <div className="mt-6">
          <ErrorBox pesan={hasil.error} />
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-xl border border-line bg-surface">
          <table className="w-full text-sm">
            <thead className="text-left text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-4 py-3 font-medium">Nama</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Tanggal Gabung</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {[...hasil.data.anggota]
                .sort((a, b) => a.nama.localeCompare(b.nama))
                .map((anggota) => (
                  <tr key={anggota.id_anggota}>
                    <td className="px-4 py-3 font-medium">{anggota.nama}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded px-1.5 py-0.5 text-xs font-medium ${
                          anggota.status === "AKTIF"
                            ? "bg-success/15 text-success-text"
                            : "bg-line text-muted"
                        }`}
                      >
                        {anggota.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      {anggota.tanggal_gabung
                        ? formatTanggal(anggota.tanggal_gabung)
                        : "-"}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
