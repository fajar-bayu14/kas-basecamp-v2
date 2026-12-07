"use client";

import { useEffect, useState } from "react";
import { animate, useReducedMotion } from "motion/react";
import { formatRupiah } from "@/lib/format";

export function CountUp({ value }: { value: number }) {
  const reduce = useReducedMotion();
  const [animasi, setAnimasi] = useState(value);

  useEffect(() => {
    if (reduce) return;
    const kontrol = animate(0, value, {
      duration: 0.6,
      ease: "easeOut",
      onUpdate: (angka) => setAnimasi(Math.round(angka)),
    });
    return () => kontrol.stop();
  }, [value, reduce]);

  return (
    <span className="tabular-nums">{formatRupiah(reduce ? value : animasi)}</span>
  );
}
