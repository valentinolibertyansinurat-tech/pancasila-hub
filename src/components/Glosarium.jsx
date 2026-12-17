import { useState } from "react";
import G from "../data/glosarium.json";
import { c, h1, eyebrow } from "../lib.jsx";

export default function Glosarium() {
  const [q, setQ] = useState("");
  const kata = q.trim().toLowerCase();
  const hasil = G.filter((g) => !kata || `${g.istilah} ${g.arti}`.toLowerCase().includes(kata));
  return (
    <div>
      <p className={eyebrow}>Kamus Istilah</p>
      <h1 className={h1 + " mt-1"}>Glosarium Pancasila</h1>
      <p className="mt-2 max-w-2xl text-muted">Definisi singkat istilah-istilah penting dalam materi Pancasila. Ketuk label sila untuk membuka materinya.</p>
      <div className="mt-5 max-w-xl">
        <label htmlFor="glosarium-input" className="sr-only">Cari istilah</label>
        <input id="glosarium-input" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari istilah… mis. musyawarah" className="w-full rounded-2xl border border-line bg-surface px-4 py-3 shadow-card outline-none placeholder:text-muted focus:border-brand" />
      </div>
      <p aria-live="polite" className="mt-4 text-sm text-muted">
        {hasil.length} istilah{hrefTip(kata)}
      </p>
      {hasil.length > 0 ? (
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {hasil.map((g) => (
            <article key={g.istilah} className={c + " transition hover:border-brand"}>
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-display text-lg font-bold leading-snug">{g.istilah}</h2>
                {g.sila && <a href={`belajar?sila=${g.sila}`} className="shrink-0 rounded-full bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand hover:underline">Sila {g.sila}</a>}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">{g.arti}</p>
            </article>
          ))}
        </div>
      ) : (
        <div className={c + " mt-3 text-center"}>
          <p className="font-semibold">Istilah “{q.trim()}” tidak ditemukan.</p>
          <p className="text-sm text-muted">Coba kata lain, atau cari di <a href="cari" className="font-semibold text-brand hover:underline">halaman Pencarian</a>.</p>
        </div>
      )}
    </div>
  );
  function hrefTip(k) { return k ? ` untuk “${q.trim()}”` : ""; }
}
