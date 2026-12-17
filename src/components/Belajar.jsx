import { useEffect, useState } from "react";
import sila from "../data/sila.json";
import { useLS, Reveal, c, btn, btnSoft, h1, eyebrow } from "../lib.jsx";
import SilaArt from "./SilaArt.jsx";
const silaDariURL = () => {
  const n = Number(new URLSearchParams(location.search).get("sila"));
  return sila.some((s) => s.no === n) ? n : null;
};
export default function Belajar() {
  const [open, setOpen] = useState(silaDariURL);
  useEffect(() => {
    const f = () => { const n = silaDariURL(); if (n) setOpen(n); };
    addEventListener("popstate", f);
    return () => removeEventListener("popstate", f);
  }, []);
  const [rawP, setRawP] = useLS("paham", []);
  // Data tersimpan bisa rusak/tipe salah (edit manual, versi lama) — normalisasi.
  const p = [...new Set((Array.isArray(rawP) ? rawP : []).filter((n) => sila.some((s) => s.no === n)))];
  const pct = Math.round((p.length / sila.length) * 100);
  const tog = (n) => setRawP(p.includes(n) ? p.filter((x) => x !== n) : [...p, n]);
  const [bicara, setBicara] = useState(null);
  useEffect(() => () => { try { speechSynthesis.cancel(); } catch {} }, []);
  const dengarkan = (s) => {
    if (typeof speechSynthesis === "undefined") return;
    if (bicara === s.no) { speechSynthesis.cancel(); setBicara(null); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(`Sila ${s.no}. ${s.nama}. Lambang: ${s.lambang}. ${s.makna} Contoh: ${s.contoh}`);
    u.lang = "id-ID"; u.rate = 0.97;
    u.onend = () => setBicara(null);
    speechSynthesis.speak(u);
    setBicara(s.no);
  };
  return (
    <div>
      <p className={eyebrow}>Materi Pembelajaran</p>
      <h1 className={h1 + " mt-1"}>Belajar 5 Sila</h1>
      <p className="mt-2 max-w-2xl text-muted">Buka tiap sila untuk membaca makna, butir pengamalan, dan contohnya. Tandai yang sudah dipahami dan dengarkan materinya bila perlu. Istilah tertentu dijelaskan di <a href="glosarium" className="font-semibold text-brand hover:underline">Glosarium</a>.</p>
      <div className="mt-4" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Progres belajar">
        <div className="h-3 rounded-full bg-surface2"><div className="h-3 rounded-full bg-gradient-to-r from-brand to-accent-bright transition-all" style={{ width: pct + "%" }} /></div>
        <p className="text-sm mt-1.5 text-muted">{p.length}/{sila.length} sila dipahami ({pct}%)</p>
        {pct === 100 && <p className="text-sm mt-1 font-semibold text-green-700 dark:text-green-400">🎉 Semua sila selesai dipelajari. Uji pemahamanmu di halaman <a href="kuis" className="underline">Kuis</a>!</p>}
      </div>
      <div className="mt-6 space-y-4">
        {sila.map((s) => (
          <Reveal key={s.no}>
            <div className={c} style={{ borderLeft: `8px solid ${s.warna}` }}>
              <button className="w-full text-left flex gap-3 items-center" aria-expanded={open === s.no} onClick={() => setOpen(open === s.no ? null : s.no)}>
                <SilaArt no={s.no} className="w-14 h-14" />
                <span className="flex-1"><b>Sila {s.no}</b><br />{s.nama}<br /><small>Lambang: {s.lambang}</small></span>
                <span aria-hidden className={"text-muted transition-transform " + (open === s.no ? "rotate-180" : "")}>▾</span>
              </button>
              {open === s.no && (
                <div className="mt-4 space-y-3">
                  <p>{s.makna}</p>
                  <ul className="list-disc pl-5">{s.butir.map((b) => <li key={b}>{b}</li>)}</ul>
                  <p className="italic">Contoh: {s.contoh}</p>
                  <div className="flex flex-wrap gap-2">
                    <button onClick={() => tog(s.no)} className={btn}>{p.includes(s.no) ? "✓ Sudah paham (batalkan)" : "Tandai sudah paham"}</button>
                    {"speechSynthesis" in window && <button onClick={() => dengarkan(s)} className={btnSoft} aria-pressed={bicara === s.no}>{bicara === s.no ? "⏹ Berhenti mendengarkan" : "🔊 Dengarkan materi"}</button>}
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
