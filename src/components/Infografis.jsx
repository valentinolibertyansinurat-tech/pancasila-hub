import { useState } from "react";
import sila from "../data/sila.json";
import { c, btn, btnAlt, h1, eyebrow, chip } from "../lib.jsx";
import SilaArt, { silaImg } from "./SilaArt.jsx";
const wrap = (x, t, px, py, w, lh) => {
  let l = "";
  for (const k of t.split(" ")) {
    const coba = l ? l + k : k;
    // Jangan cetak baris kosong di awal; kata yang melebihi lebar dibiarkan utuh.
    if (l && x.measureText(coba).width > w) { x.fillText(l, px, py); py += lh; l = k; }
    else l = coba;
  }
  if (l) x.fillText(l, px, py);
  return py + lh;
};
async function unduh(s, namaPoster = "") {
  const cv = document.createElement("canvas"); cv.width = 900; cv.height = 520;
  const x = cv.getContext("2d");
  x.fillStyle = "#fffdf7"; x.fillRect(0, 0, 900, 520); x.fillStyle = s.warna; x.fillRect(0, 0, 900, 28);
  x.fillStyle = s.warna; x.fillRect(0, 492, 900, 28);
  x.fillStyle = "#2b2119"; x.font = "bold 36px Georgia, serif"; x.fillText(`Sila ${s.no}`, 40, 90);
  x.font = "bold 28px Georgia, serif"; let y = wrap(x, s.nama, 40, 140, 620, 36);
  x.font = "22px sans-serif"; y = wrap(x, "Lambang: " + s.lambang, 40, y + 10, 620, 30);
  y = wrap(x, s.ringkas, 40, Math.max(y + 10, 330), 820, 30);
  x.fillStyle = "#fff7e8"; x.font = "600 16px sans-serif";
  x.fillText(namaPoster.trim() ? `${namaPoster.trim().slice(0, 60)} · Pancasila Hub` : "Pancasila Hub", 40, 512);
  // Gambar lambang SVG di kanan atas (gagal memuat tidak menggagalkan unduhan)
  try {
    const img = new Image();
    await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = silaImg[s.no]; });
    x.drawImage(img, 690, 48, 170, 170);
  } catch { /* teks tetap terunduh tanpa gambar */ }
  const a = document.createElement("a"); a.href = cv.toDataURL("image/png"); a.download = `sila-${s.no}.png`; a.click();
}
export default function Infografis() {
  const [f, setF] = useState("Semua"), [msg, setMsg] = useState(""), [nama, setNama] = useState("");
  const cats = ["Semua", ...new Set(sila.map((s) => s.kat))];
  const salin = async (s) => { try { await navigator.clipboard.writeText(`Sila ${s.no}: ${s.nama}\nLambang: ${s.lambang}\n${s.ringkas}`); setMsg(`Teks sila ${s.no} disalin.`); } catch { setMsg("Gagal menyalin."); } };
  const bagikan = async (s) => {
    const data = { title: `Sila ${s.no} — Pancasila Hub`, text: `Sila ${s.no}: ${s.nama} (${s.lambang})`, url: `${location.origin}${location.pathname.replace(/[^/]*$/, "")}belajar?sila=${s.no}` };
    try {
      if (navigator.share) { await navigator.share(data); setMsg("Terima kasih sudah membagikan!"); }
      else { await navigator.clipboard.writeText(`${data.text}\n${data.url}`); setMsg("Tautan sila disalin."); }
    } catch { /* pengguna membatalkan dialog bagikan */ }
  };
  return (
    <div>
      <p className={eyebrow}>Galeri & Poster</p>
      <h1 className={h1 + " mt-1"}>Galeri Infografis</h1>
      <p className="mt-2 max-w-2xl text-muted">Unduh poster tiap sila sebagai gambar. Isi namamu agar tercetak di poster yang diunduh.</p>
      <div className="mt-4 max-w-md">
        <label htmlFor="nama-poster" className="text-sm font-semibold">Nama pada poster (opsional)</label>
        <input id="nama-poster" value={nama} maxLength={60} onChange={(e) => setNama(e.target.value)} placeholder="Mis. Kelompok 3 — Kelas XI-A" className="mt-1 w-full rounded-xl border border-line bg-surface px-3 py-2.5 shadow-card outline-none placeholder:text-muted focus:border-brand" />
      </div>
      <div className="flex flex-wrap gap-2 my-4" role="group" aria-label="Kategori">
        {cats.map((k) => <button key={k} aria-pressed={f === k} onClick={() => setF(k)} className={chip(f === k)}>{k}</button>)}
      </div>
      <p aria-live="polite" className="text-sm h-5 text-muted">{msg}</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sila.filter((s) => f === "Semua" || s.kat === f).map((s) => (
          <div key={s.no} className={c} style={{ borderTop: `8px solid ${s.warna}` }}>
            <SilaArt no={s.no} alt={`Lambang sila ${s.no}: ${s.lambang}`} className="w-28 h-28" />
            <h2 className="font-bold mt-1">Sila {s.no}</h2><p>{s.nama}</p>
            <p className="text-sm mt-1">Lambang: {s.lambang}</p><p className="text-sm mt-2">{s.ringkas}</p>
            <div className="flex flex-wrap gap-2 mt-4">
              <button className={btn} onClick={() => unduh(s, nama)}>Unduh poster</button>
              <button className={btnAlt} onClick={() => salin(s)}>Salin teks</button>
              <button className={btnAlt + " !bg-surface !text-brand ring-1 ring-line"} onClick={() => bagikan(s)}>Bagikan</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
