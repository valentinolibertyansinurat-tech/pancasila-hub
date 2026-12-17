import { useState } from "react";
import G from "../data/skenario.json";
import { useLS, shuffle, c, btn, h1, eyebrow } from "../lib.jsx";
export default function Game() {
  const [list, setList] = useState(() => shuffle(G));
  const [i, setI] = useState(0), [pick, setPick] = useState(null), [tot, setTot] = useState(0), [done, setDone] = useState(false);
  const [best, setBest] = useLS("skorGame", 0);
  const ulang = () => { setList(shuffle(G)); setI(0); setPick(null); setTot(0); setDone(false); };
  const pilih = (k) => { if (pick !== null) return; setPick(k); setTot(tot + list[i].o[k][1]); };
  const next = () => { if (i + 1 < list.length) { setI(i + 1); setPick(null); } else { setBest(Math.max(best, tot)); setDone(true); } };
  if (done) {
    const maks = list.length * 10, t = tot / maks >= 0.8 ? "Warga Pancasilais 🌟" : tot / maks >= 0.5 ? "Warga Berkembang 🌱" : "Perlu Banyak Belajar 📖";
    return (
      <div className={c + " text-center"}>
        <h1 className="text-2xl font-bold">Skor karakter: {tot}/{maks}</h1>
        <p className="text-2xl my-3">{t}</p><p>Skor terbaik: {Math.max(best, tot)}</p>
        <button className={btn + " mt-4"} onClick={ulang}>Main lagi</button>
      </div>
    );
  }
  const s = list[i];
  return (
    <div><p className={eyebrow}>Game Skenario</p><h1 className={h1 + " mt-1 mb-5"}>Ambil Keputusanmu</h1><div className={c}>
      <p className="text-sm">Situasi {i + 1}/{list.length} · {s.k} · Skor: {tot}</p>
      <div className="h-2 rounded-full bg-surface2 mt-2" role="progressbar" aria-valuenow={i} aria-valuemin={0} aria-valuemax={list.length} aria-label={`Progres situasi ${i}/${list.length}`}><div className="h-2 rounded-full bg-brand transition-all" style={{ width: `${(i / list.length) * 100}%` }} /></div>
      <h1 className="text-xl font-bold my-3">{s.t}</h1>
      <div className="space-y-2">
        {s.o.map((o, k) => (
          <button key={k} disabled={pick !== null} onClick={() => pilih(k)} aria-pressed={pick === k} className={"w-full text-left rounded-xl border-2 p-3 border-line disabled:cursor-not-allowed " + (pick === k ? "bg-brand-soft !border-accent" : "")}>{o[0]}</button>
        ))}
      </div>
      {pick !== null && (
        <div className="mt-4" aria-live="polite">
          <p><b>+{s.o[pick][1]} poin · Relevan: Sila {s.o[pick][2]}.</b> {s.o[pick][3]}</p>
          <button className={btn + " mt-3"} onClick={next}>{i + 1 < list.length ? "Lanjut" : "Lihat hasil"}</button>
        </div>
      )}
    </div></div>
  );
}
