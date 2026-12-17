import sila from "../data/sila.json";
import { useLS, c, btn, btnAlt, h1, eyebrow, hariIni, hitungStreak } from "../lib.jsx";
import SilaArt from "./SilaArt.jsx";

export default function Progres() {
  const [skor] = useLS("skorSila", {});
  const [remedial] = useLS("remedialKuis", []);
  const [pahamRaw] = useLS("paham", []);
  const [kunjungan] = useLS("kunjungan", []);
  const [refleksi] = useLS("refleksi", {});
  const paham = Array.isArray(pahamRaw) ? pahamRaw : [];
  const streak = hitungStreak(kunjungan);
  const daftar = sila.map((s) => {
    const d = (skor && typeof skor === "object" && skor[s.no]) || { benar: 0, total: 0, sesi: 0 };
    const pct = d.total > 0 ? Math.round((d.benar / d.total) * 100) : 0;
    return { ...s, benar: d.benar || 0, total: d.total || 0, sesi: d.sesi || 0, pct, tuntas: pct >= 80 && d.total >= 5 };
  });
  const tuntas = daftar.filter((d) => d.tuntas).length;
  const jmlRefleksi = refleksi && typeof refleksi === "object" ? Object.keys(refleksi).length : 0;
  const badges = [
    ...daftar.filter((d) => d.tuntas).map((d) => ({ ikon: "🏅", nama: `Sila ${d.no} Tuntas`, ket: `${d.pct}% dari ${d.total} jawaban` })),
    ...(tuntas === 5 ? [{ ikon: "🥇", nama: "Penjaga Pancasila", ket: "Kelima sila tuntas ≥80%" }] : []),
    ...(streak >= 7 ? [{ ikon: "🔥", nama: "Streak 7 Hari", ket: "Belajar 7 hari berturut-turut" }] : []),
    ...(streak === 1 ? [{ ikon: "🌱", nama: "Langkah Pertama", ket: "Kunjungan pertamamu tercatat" }] : []),
    ...(jmlRefleksi >= 7 ? [{ ikon: "📔", nama: "Penulis Refleksi", ket: `${jmlRefleksi} catatan refleksi` }] : []),
    ...(paham.length >= 5 ? [{ ikon: "📖", nama: "Semua Materi Dipahami", ket: "5/5 sila ditandai paham" }] : []),
  ];
  return (
    <div className="space-y-8">
      <header>
        <p className={eyebrow}>Dashboard Belajar</p>
        <h1 className={h1 + " mt-1"}>Progres &amp; Pencapaian</h1>
        <p className="mt-2 max-w-2xl text-muted">Ringkasan penguasaan tiap sila dari aktivitas kuismu, soal yang perlu dilatih ulang, dan pencapaian yang sudah diraih.</p>
      </header>

      <section aria-label="Ringkasan streak dan remedial" className="grid gap-3 sm:grid-cols-3">
        <div className={c}>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">Streak belajar</p>
          <p className="mt-1 font-display text-3xl font-bold text-brand">🔥 {streak} <span className="text-base font-normal text-muted">hari</span></p>
          <p className="mt-1 text-sm text-muted">Terakhir berkunjung: {hariIni()}</p>
        </div>
        <div className={c}>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">Soal remedial</p>
          <p className="mt-1 font-display text-3xl font-bold text-brand">{Array.isArray(remedial) ? remedial.length : 0} <span className="text-base font-normal text-muted">soal</span></p>
          {Array.isArray(remedial) && remedial.length > 0
            ? <a href="kuis" className="mt-1 inline-block text-sm font-semibold text-brand hover:underline">Latih ulang sekarang →</a>
            : <p className="mt-1 text-sm text-muted">Tidak ada soal yang tertunda. 🎉</p>}
        </div>
        <div className={c}>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">Refleksi tercatat</p>
          <p className="mt-1 font-display text-3xl font-bold text-brand">{jmlRefleksi} <span className="text-base font-normal text-muted">catatan</span></p>
          <a href="refleksi" className="mt-1 inline-block text-sm font-semibold text-brand hover:underline">Tulis refleksi hari ini →</a>
        </div>
      </section>

      <section aria-labelledby="judul-penguasaan">
        <h2 id="judul-penguasaan" className="font-display text-2xl font-bold">Penguasaan per Sila</h2>
        <div className={c + " mt-3 space-y-5"}>
          {daftar.map((d) => (
            <div key={d.no} className="flex items-start gap-3 sm:gap-4">
              <SilaArt no={d.no} className="h-12 w-12" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <p className="font-semibold">Sila {d.no} <span className="font-normal text-muted">· {d.lambang}</span></p>
                  <p className="text-sm text-muted">{d.total > 0 ? `${d.benar}/${d.total} benar (${d.pct}%) · ${d.sesi} sesi` : "Belum ada sesi kuis"}</p>
                </div>
                <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-surface2" role="progressbar" aria-valuenow={d.pct} aria-valuemin={0} aria-valuemax={100} aria-label={`Penguasaan sila ${d.no} ${d.pct} persen`}>
                  <div className={"h-full rounded-full transition-all " + (d.pct >= 80 ? "bg-gradient-to-r from-brand to-accent-bright" : "bg-accent")} style={{ width: `${d.pct}%` }} />
                </div>
                <p className="mt-1 text-sm">{d.tuntas ? <span className="font-medium text-brand">🏅 Tuntas — lanjut pertahankan!</span> : d.total > 0 ? <span className="text-muted">Target tuntas: 80% (minimal 5 jawaban).</span> : <span className="text-muted">Klik “Sila {d.no}” di halaman Kuis untuk memulai.</span>}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="judul-badge">
        <h2 id="judul-badge" className="font-display text-2xl font-bold">Pencapaian</h2>
        {badges.length > 0 ? (
          <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {badges.map((b) => (
              <li key={b.nama} className={c + " flex items-center gap-3"}>
                <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand-soft text-2xl ring-1 ring-accent-bright/30">{b.ikon}</span>
                <span><b className="block leading-snug">{b.nama}</b><small className="text-muted">{b.ket}</small></span>
              </li>
            ))}
          </ul>
        ) : (
          <div className={c + " mt-3"}>
            <p>Belum ada pencapaian. Selesaikan satu sesi kuis dengan skor minimal 80% pada satu sila untuk meraih badge pertamamu.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a href="kuis" className={btn}>Mulai Kuis</a>
              <a href="belajar" className={btnAlt}>Belajar Dulu</a>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
