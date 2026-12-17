import { useState } from "react";
import K from "../data/kuis.json";
import sila from "../data/sila.json";
import { useLS, shuffle, c, btn, btnAlt, h1, eyebrow } from "../lib.jsx";
import SilaArt from "./SilaArt.jsx";

// Setiap soal diberi indeks asal (idx) agar bisa dilacak untuk remedial.
const semuaIdx = K.map((x, i) => [...x, i]);
const prep = (pool) => shuffle(pool).map(([s, q, o, e, idx]) => ({ s, q, e, idx, o: shuffle(o.map((t, i) => ({ t, ok: i === 0 }))) }));

export default function Kuis() {
  const [qs, setQs] = useState(null), [i, setI] = useState(0), [pick, setPick] = useState(null), [sc, setSc] = useState(0), [done, setDone] = useState(false), [scope, setScope] = useState(0);
  const [tally, setTally] = useState({});
  const [h, setH] = useLS("riwayatKuis", []);
  const [skorSila, setSkorSila] = useLS("skorSila", {});
  const [remedial, setRemedial] = useLS("remedialKuis", []);
  const rem = Array.isArray(remedial) ? remedial : [];

  const startPool = (pool, n) => { setScope(n); setQs(prep(pool)); setTally({}); setI(0); setPick(null); setSc(0); setDone(false); };
  const start = (n) => startPool(n ? semuaIdx.filter((x) => x[0] === n) : semuaIdx, n);
  const startRemedial = () => startPool(semuaIdx.filter((x) => rem.includes(x[4])), -1);

  const jawab = (k) => {
    if (pick !== null) return;
    const q = qs[i];
    setPick(k);
    const benar = q.o[k].ok;
    if (benar) setSc(sc + 1);
    setTally((t) => {
      const cur = t[q.s] || { benar: 0, total: 0 };
      return { ...t, [q.s]: { benar: cur.benar + (benar ? 1 : 0), total: cur.total + 1 } };
    });
    // Remedial: jawaban salah masuk daftar, jawaban benar di sesi remedial mengeluarkannya.
    setRemedial((r) => {
      const arr = Array.isArray(r) ? r : [];
      if (!benar) return arr.includes(q.idx) ? arr : [...arr, q.idx];
      return arr.filter((x) => x !== q.idx);
    });
  };

  const next = () => {
    if (i + 1 < qs.length) { setI(i + 1); setPick(null); return; }
    setH([{ tgl: new Date().toLocaleDateString("id-ID"), sc, n: qs.length, scope }, ...(Array.isArray(h) ? h : [])].slice(0, 10));
    setSkorSila((prev) => {
      const out = { ...(prev && typeof prev === "object" ? prev : {}) };
      for (const [sn, v] of Object.entries(tally)) {
        const cur = out[sn] || { benar: 0, total: 0, sesi: 0 };
        out[sn] = { benar: cur.benar + v.benar, total: cur.total + v.total, sesi: cur.sesi + 1 };
      }
      return out;
    });
    setDone(true);
  };

  if (!qs) return (
    <div>
      <p className={eyebrow}>Uji Pemahaman</p>
      <h1 className={h1 + " mt-1"}>Kuis</h1>
      <p className="mt-2 max-w-2xl text-muted">Pilih cakupan soal. Urutan soal dan jawaban diacak. Soal yang kamu jawab salah akan masuk <b className="text-ink">mode remedial</b> untuk dilatih ulang.</p>
      <div className="mt-5 flex flex-wrap gap-2">
        <button className={btn} onClick={() => start(0)}>Semua sila ({K.length} soal)</button>
        {sila.map((s) => <button key={s.no} className={btnAlt + " !gap-2"} onClick={() => start(s.no)}><SilaArt no={s.no} className="h-6 w-6" /> Sila {s.no}</button>)}
      </div>
      {rem.length > 0 && (
        <div className={c + " mt-6 border-brand/40 bg-brand-soft/40"}>
          <h2 className="font-display text-lg font-bold">🎯 Mode Remedial — {rem.length} soal tertunda</h2>
          <p className="mt-1 text-sm text-muted">Soal-soal ini pernah kamu jawab salah. Latih ulang sampai semuanya benar untuk membuka badge di halaman Progres.</p>
          <button className={btn + " mt-3"} onClick={startRemedial}>Mulai Remedial ({rem.length} soal)</button>
        </div>
      )}
      {Array.isArray(h) && h.length > 0 && (
        <div className={c + " mt-6"}>
          <h2 className="font-display text-lg font-bold">Riwayat skor</h2>
          <ul className="mt-2 text-sm text-muted">{h.map((r, k) => <li key={k}>{r.tgl}: <b className="text-ink">{r.sc}/{r.n}</b>{r.scope ? ` · Sila ${r.scope}` : r.scope === -1 ? " · Remedial" : " · Semua sila"}</li>)}</ul>
          <div className="mt-3 flex flex-wrap gap-2">
            <button className={btnAlt} onClick={() => setH([])}>Hapus riwayat</button>
            <a href="progres" className={btnAlt + " !bg-surface !text-brand ring-1 ring-line"}>Lihat Progres →</a>
          </div>
        </div>
      )}
    </div>
  );

  if (done) {
    const pct = Math.round((sc / qs.length) * 100);
    const b = pct >= 80 ? "🥇 Penjaga Pancasila" : pct >= 60 ? "🥈 Pelajar Teladan" : "🥉 Pemula Semangat";
    return (
      <div className={c + " py-10 text-center"}>
        <p className="text-5xl" aria-hidden>{pct >= 80 ? "🥇" : pct >= 60 ? "🥈" : "🥉"}</p>
        <h1 className="mt-3 font-display text-3xl font-bold">Skor akhir: {sc}/{qs.length} ({pct}%)</h1>
        <p className="mt-2 font-display text-2xl text-accent">{b}</p>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">{rem.length > 0 ? `Masih ada ${rem.length} soal remedial yang bisa kamu latih.` : "Tidak ada soal remedial yang tertunda — kerja bagus!"}</p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {rem.length > 0 && <button className={btn} onClick={startRemedial}>Latih Remedial</button>}
          <button className={btnAlt} onClick={() => start(scope)}>Ulangi kuis ini</button>
          <button className={btn + " !bg-surface !text-brand ring-1 ring-line"} onClick={() => setQs(null)}>Kembali</button>
        </div>
      </div>
    );
  }

  const q = qs[i];
  return (
    <div className={c}>
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
        <span>Soal {i + 1}/{qs.length} · Sila {q.s} · Skor: {sc}</span>
        <span className="rounded-full bg-surface2 px-2.5 py-0.5 font-semibold text-brand">Sila {q.s}</span>
      </div>
      <div className="mt-3 h-2 rounded-full bg-surface2" role="progressbar" aria-valuenow={i} aria-valuemin={0} aria-valuemax={qs.length} aria-label={`Progres kuis ${i}/${qs.length}`}>
        <div className="h-2 rounded-full bg-gradient-to-r from-brand to-accent-bright transition-all" style={{ width: `${(i / qs.length) * 100}%` }} />
      </div>
      <h2 className="mt-4 font-display text-xl font-bold leading-snug md:text-2xl">{q.q}</h2>
      <div className="mt-4 space-y-2">
        {q.o.map((o, k) => {
          const st = pick === null ? "border-line bg-surface hover:border-brand" : o.ok ? "border-green-600 bg-green-50 dark:bg-green-950/40" : pick === k ? "border-brand bg-brand-soft" : "border-line opacity-70";
          return (
            <button key={k} disabled={pick !== null} onClick={() => jawab(k)} aria-pressed={pick === k}
              className={"flex w-full items-center gap-3 rounded-xl border-2 p-3.5 text-left transition disabled:cursor-not-allowed " + st}>
              <span aria-hidden className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-current text-xs font-bold">{String.fromCharCode(65 + k)}</span>
              <span className="flex-1">{o.t}</span>
              {pick !== null && o.ok && <span aria-hidden>✓</span>}
            </button>
          );
        })}
      </div>
      {pick !== null && (
        <div className={"mt-4 rounded-xl border p-4 " + (q.o[pick].ok ? "border-green-600/40 bg-green-50 dark:bg-green-950/30" : "border-brand/40 bg-brand-soft/50")} aria-live="polite">
          <p><b>{q.o[pick].ok ? "Benar! 🎉" : "Belum tepat."}</b> {q.e}</p>
          {!q.o[pick].ok && <p className="mt-1 text-sm text-muted">Soal ini masuk mode remedial — kamu akan bisa mengulanginya setelah kuis selesai.</p>}
          <button className={btn + " mt-3"} onClick={next}>{i + 1 < qs.length ? "Lanjut →" : "Lihat skor"}</button>
        </div>
      )}
    </div>
  );
}
