import { useMemo, useState } from "react";
import sila from "../data/sila.json";
import timeline from "../data/timeline.json";
import kasus from "../data/kasus.json";
import kuis from "../data/kuis.json";
import { c, h1, eyebrow } from "../lib.jsx";
import SilaArt from "./SilaArt.jsx";

const cocok = (q, teks) => teks.toLowerCase().includes(q);

export default function Cari() {
  const [q, setQ] = useState("");
  const kata = q.trim().toLowerCase();
  const hasil = useMemo(() => {
    if (!kata) return null;
    return {
      sila: sila.filter((s) => cocok(kata, `${s.nama} ${s.lambang} ${s.makna} ${s.ringkas} ${s.contoh} ${s.butir.join(" ")}`)),
      timeline: timeline.filter((t) => cocok(kata, `${t.tanggal} ${t.judul} ${t.detail} ${t.tokoh || ""} ${t.dokumen || ""}`)),
      kasus: kasus.filter((k) => cocok(kata, `${k.judul} ${k.uraian} ${k.kat} ${k.analisis.map((a) => a.join(" ")).join(" ")}`)),
      kuis: kuis.filter((k) => cocok(kata, k[1])),
    };
  }, [kata]);

  const Grup = ({ judul, jumlah, anak }) =>
    jumlah > 0 && (
      <section aria-label={judul} className="mt-6">
        <h3 className="font-display text-lg font-bold">{judul} <span className="text-sm font-normal text-muted">({jumlah})</span></h3>
        <div className="mt-2 space-y-2">{anak}</div>
      </section>
    );

  return (
    <div>
      <p className={eyebrow}>Jelajahi Semua Materi</p>
      <h1 className={h1 + " mt-1"}>Pencarian</h1>
      <p className="mt-2 max-w-2xl text-muted">Cari kata kunci di materi sila, timeline sejarah, studi kasus, dan soal kuis.</p>
      <form className="mt-5" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="cari-input" className="sr-only">Kata kunci pencarian</label>
        <input id="cari-input" autoFocus type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Mis. musyawarah, BPUPKI, perundungan…" className="w-full rounded-2xl border border-line bg-surface px-4 py-3 text-lg shadow-card outline-none placeholder:text-muted focus:border-brand" />
      </form>

      {!kata && (
        <div className={c + " mt-6"}>
          <h2 className="font-display text-lg font-bold">Coba kata kunci populer</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {["musyawarah", "BPUPKI", "keadilan", "perundungan", "Bhinneka", "gotong royong"].map((k) => (
              <button key={k} onClick={() => setQ(k)} className="rounded-full border border-line bg-surface2 px-3 py-1.5 text-sm font-medium transition hover:border-brand hover:text-brand">{k}</button>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted">Tidak menemukan istilah? Coba <a href="glosarium" className="font-semibold text-brand hover:underline">Glosarium</a> untuk definisi kata-per-kata.</p>
        </div>
      )}

      {hasil && (
        <div aria-live="polite">
          <p className="mt-5 text-sm text-muted">
            {hasil.sila.length + hasil.timeline.length + hasil.kasus.length + hasil.kuis.length} hasil untuk “<b className="text-ink">{q.trim()}</b>”
          </p>
          <Grup judul="Materi Sila" jumlah={hasil.sila.length} anak={hasil.sila.map((s) => (
            <a key={s.no} href={`belajar?sila=${s.no}`} className={c + " flex items-center gap-3 transition hover:border-brand"}>
              <SilaArt no={s.no} className="h-11 w-11" />
              <span><b>Sila {s.no} — {s.nama}</b><span className="block text-sm text-muted">Lambang: {s.lambang} · {s.ringkas}</span></span>
            </a>
          ))} />
          <Grup judul="Timeline Sejarah" jumlah={hasil.timeline.length} anak={hasil.timeline.map((t, i) => (
            <a key={i} href="timeline" className={c + " block transition hover:border-brand"}>
              <span className="text-sm font-semibold text-accent">{t.tanggal}</span>
              <b className="block">{t.judul}</b>
              <span className="text-sm text-muted">{t.detail}</span>
            </a>
          ))} />
          <Grup judul="Studi Kasus" jumlah={hasil.kasus.length} anak={hasil.kasus.map((k) => (
            <a key={k.id} href="kasus" className={c + " block transition hover:border-brand"}>
              <b className="block">{k.judul}</b>
              <span className="text-sm text-muted">{k.kat} · {k.uraian}</span>
            </a>
          ))} />
          <Grup judul="Soal Kuis" jumlah={hasil.kuis.length} anak={hasil.kuis.map((k, i) => (
            <a key={i} href="kuis" className={c + " block transition hover:border-brand"}>
              <span className="text-sm font-semibold text-accent">Sila {k[0]}</span>
              <span className="block">{k[1]}</span>
            </a>
          ))} />
          {hasil.sila.length + hasil.timeline.length + hasil.kasus.length + hasil.kuis.length === 0 && (
            <div className={c + " mt-6 text-center"}>
              <p className="text-3xl" aria-hidden>🔍</p>
              <p className="mt-2 font-semibold">Tidak ada hasil untuk “{q.trim()}”.</p>
              <p className="text-sm text-muted">Coba kata kunci lain yang lebih umum, atau lihat <a href="glosarium" className="font-semibold text-brand hover:underline">Glosarium</a>.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
