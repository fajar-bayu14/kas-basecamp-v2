export function ErrorBox({ pesan }: { pesan: string }) {
  return (
    <div className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-800">
      <p className="font-medium">Data kas tidak dapat ditampilkan.</p>
      <p className="mt-1 text-sm">{pesan}</p>
    </div>
  );
}

export function RekapSkeleton() {
  return (
    <div className="space-y-4">
      <div className="h-9 w-64 animate-pulse rounded bg-zinc-200" />
      <div className="grid gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-24 animate-pulse rounded-lg bg-zinc-200" />
        ))}
      </div>
      <div className="h-64 animate-pulse rounded-lg bg-zinc-200" />
    </div>
  );
}
