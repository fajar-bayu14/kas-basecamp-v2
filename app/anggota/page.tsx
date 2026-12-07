import { getKasData } from "@/lib/data";
import { formatTanggal } from "@/lib/format";
import { ErrorBox } from "../ui";

export default async function AnggotaPage() {
  const hasil = await getKasData();

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">Anggota</h1>
      <p className="mt-1 text-sm text-zinc-600">
        Daftar anggota kas. Data kontak tidak ditampilkan.
      </p>

      {!hasil.ok ? (
        <div className="mt-6">
          <ErrorBox pesan={hasil.error} />
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-lg border border-zinc-200 bg-white">
          <table className="w-full min-w-[480px] text-sm">
            <thead className="bg-zinc-50 text-left text-xs uppercase tracking-wide text-zinc-500">
              <tr>
                <th className="px-3 py-2 font-medium">Nama</th>
                <th className="px-3 py-2 font-medium">Status</th>
                <th className="px-3 py-2 font-medium">Tanggal Gabung</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {[...hasil.data.anggota]
                .sort((a, b) => a.nama.localeCompare(b.nama))
                .map((anggota) => (
                  <tr key={anggota.id_anggota}>
                    <td className="px-3 py-2 font-medium">{anggota.nama}</td>
                    <td className="px-3 py-2">
                      <span
                        className={`rounded px-1.5 py-0.5 text-xs font-medium ${
                          anggota.status === "AKTIF"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-zinc-200 text-zinc-600"
                        }`}
                      >
                        {anggota.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-3 py-2">
                      {anggota.tanggal_gabung ? formatTanggal(anggota.tanggal_gabung) : "-"}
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
