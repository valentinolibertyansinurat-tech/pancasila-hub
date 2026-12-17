import { useState } from "react";
import D from "../data/kasus.json";
import { useLS, c, btn, btnSoft, h1, eyebrow, chip } from "../lib.jsx";
export default function Kasus() {
  const [f, setF] = useState("Semua");
  const [v, setV] = useLS("kasusLokal", {});
  const [txt, setTxt] = useState({});
  const cats = ["Semua", ...new Set(D.map((x) => x.kat))];
  const get = (id) => {
    const d = (v && typeof v === "object" && v[id]) || {};
    return { y: Number(d.y) || 0, n: Number(d.n) || 0, my: d.my === "y" || d.my === "n" ? d.my : null, kom: Array.isArray(d.kom) ? d.kom : [] };
  };
  const up = (id, fn) => setV({ ...v, [id]: fn(get(id)) });
  // Bisa mengubah pilihan: suara lama dikurangi, suara baru ditambahkan.
  const vote = (id, x) => up(id, (d) => {
    if (d.my === x) return d;
    const nd = { ...d, [x]: d[x] + 1, my: x };
    if (d.my) nd[d.my] = Math.max(0, d[d.my] - 1);
    return nd;
  });
  const kirim = (id) => { const t = (txt[id] || "").trim(); if (!t) return; up(id, (d) => ({ ...d, kom: [...d.kom, t.slice(0, 300)] })); setTxt({ ...txt, [id]: "" }); };
  const hapusKom = (id, idx) => up(id, (d) => ({ ...d, kom: d.kom.filter((_, i) => i !== idx) }));
  return (
    <div>
      <p className={eyebrow}>Diskusi & Refleksi</p><h1 className={h1 + " mt-1"}>Studi Kasus Sehari-hari</h1><p className="mt-2 max-w-2xl text-muted">Baca kasus keseharian, lihat analisis silanya, lalu sampaikan pendapatmu.</p>
      <div className="flex flex-wrap gap-2 my-4" role="group" aria-label="Filter kategori">
        {cats.map((k) => <button key={k} aria-pressed={f === k} onClick={() => setF(k)} className={chip(f === k)}>{k}</button>)}
      </div>
      <div className="space-y-5">
        {D.filter((x) => f === "Semua" || x.kat === f).map((x) => {
          const d = get(x.id);
          return (
            <article key={x.id} className={c}>
              <span className="text-xs font-semibold text-brand">{x.kat}</span>
              <h2 className="font-bold text-lg">{x.judul}</h2><p className="mt-1">{x.uraian}</p>
              <ul className="mt-3 list-disc pl-5">{x.analisis.map((a) => <li key={a[0]}><b>Sila {a[0]}:</b> {a[1]}</li>)}</ul>
              <p className="mt-4 text-sm">Apakah kamu setuju dengan sikap yang diambil?</p>
              <div className="flex flex-wrap gap-2 mt-1">
                <button aria-pressed={d.my === "y"} onClick={() => vote(x.id, "y")} className={btn + (d.my === "y" ? " ring-4 ring-accent-bright" : "")}>👍 Setuju ({d.y})</button>
                <button aria-pressed={d.my === "n"} onClick={() => vote(x.id, "n")} className={btn + (d.my === "n" ? " ring-4 ring-accent-bright" : "")}>👎 Tidak ({d.n})</button>
                {d.my && <span className="text-xs self-center text-muted">Kamu bisa mengubah pilihan dengan menekan tombol lain.</span>}
              </div>
              <ul className="mt-3 space-y-1 text-sm">{d.kom.map((k, i) => (
                <li key={i} className="bg-surface2 rounded p-2 flex gap-2 items-start">
                  <span className="flex-1 break-words">{k}</span>
                  <button onClick={() => hapusKom(x.id, i)} aria-label="Hapus komentar" className="shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold bg-surface2 hover:bg-surface2 hover:text-brand">Hapus</button>
                </li>))}</ul>
              <form className="flex gap-2 mt-2" onSubmit={(e) => { e.preventDefault(); kirim(x.id); }}>
                <input value={txt[x.id] || ""} maxLength={300} onChange={(e) => setTxt({ ...txt, [x.id]: e.target.value })} aria-label="Tulis komentar" placeholder="Tulis komentar (disimpan di perangkatmu)" className="flex-1 min-w-0 rounded-lg border-2 border-line bg-transparent px-3 py-2" />
                <button type="submit" className={btn}>Kirim</button>
              </form>
            </article>
          );
        })}
      </div>
    </div>
  );
}
