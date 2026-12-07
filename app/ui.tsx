export function ErrorBox({ pesan }: { pesan: string }) {
  return (
    <div className="rounded-xl border border-[#fca5a5] bg-[#fef2f2] p-4 text-[#991b1b]">
      <p className="font-medium">Data kas tidak dapat ditampilkan.</p>
      <p className="mt-1 text-sm">{pesan}</p>
    </div>
  );
}

export function RekapSkeleton() {
  return (
    <div className="space-y-4">
      <div className="h-8 w-64 animate-pulse rounded bg-line" />
      <div className="grid gap-3 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-28 animate-pulse rounded-xl bg-line" />
        ))}
      </div>
      <div className="h-64 animate-pulse rounded-xl bg-line" />
    </div>
  );
}
