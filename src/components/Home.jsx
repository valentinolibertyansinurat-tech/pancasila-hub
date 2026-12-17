import sila from "../data/sila.json";
import kuis from "../data/kuis.json";
import timeline from "../data/timeline.json";
import skenario from "../data/skenario.json";
import kasus from "../data/kasus.json";
import { Reveal, c, btn, btnSoft, h1, eyebrow, useLS, hitungStreak } from "../lib.jsx";
import SilaArt from "./SilaArt.jsx";

const fitur = [
  ["belajar", "📖", "Belajar 5 Sila", "Makna, butir pengamalan, dan contoh nyata tiap sila."],
  ["timeline", "🕰️", "Timeline Sejarah", "Peristiwa penting perumusan Pancasila hingga pengesahannya."],
  ["kuis", "📝", "Kuis", "Uji pemahaman lewat soal acak dengan penjelasan jawaban."],
  ["game", "🎮", "Game Skenario", "Ambil keputusan sehari-hari dan lihat skor karaktermu."],
  ["kasus", "💬", "Studi Kasus", "Analisis kasus nyata, beri suara, dan tulis tanggapan."],
  ["progres", "📊", "Progres", "Penguasaan per sila, remedial, dan pencapaianmu."],
  ["refleksi", "📔", "Refleksi Harian", "Satu pertanyaan refleksi tiap hari, streak & catatanmu."],
  ["cari", "🔍", "Pencarian", "Cari di materi sila, timeline, kasus, dan soal kuis."],
  ["glosarium", "📖", "Glosarium", "Definisi istilah penting Pancasila dalam satu tempat."],
  ["infografis", "🖼️", "Infografis", "Galeri lambang sila yang bisa diunduh dan dibagikan."],
  ["referensi", "📚", "Referensi", "Sumber resmi, Pembukaan UUD 1945, dan daftar pustaka."],
];

// Posisi lambang mengikuti susunan perisai Garuda Pancasila:
// bintang di puncak, rantai–beringin–banteng di tengah, padi & kapas di bawah.
const posisiPerisai = {
  1: { top: "16%", left: "50%" },
  2: { top: "36%", left: "20%" },
  3: { top: "36%", left: "50%" },
  4: { top: "36%", left: "80%" },
  5: { top: "63%", left: "50%" },
};

function PerisaiSila() {
  return (
    <div className="relative mx-auto w-full max-w-[230px] sm:max-w-[320px]">
      <div aria-hidden className="pointer-events-none absolute inset-x-4 bottom-8 top-6 rounded-full bg-accent-bright/25 blur-3xl" />
      <div className="relative aspect-[5/6] w-full">
        <svg viewBox="0 0 200 240" className="absolute inset-0 h-full w-full drop-shadow-xl" aria-hidden="true">
          <defs>
            <linearGradient id="perisai" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#7b1e1e" />
              <stop offset="1" stopColor="#3f0f12" />
            </linearGradient>
          </defs>
          <path d="M26 4 H174 Q196 4 196 26 V128 Q196 172 100 236 Q4 172 4 128 V26 Q4 4 26 4 Z" fill="url(#perisai)" stroke="#d9a441" strokeWidth="3" />
          <path d="M26 14 H174 Q186 14 186 26 V128 Q186 166 100 224 Q14 166 14 128 V26 Q14 14 26 14 Z" fill="none" stroke="#d9a441" strokeOpacity=".4" strokeWidth="1" strokeDasharray="3 4" />
        </svg>
        {sila.map((s) => (
          <a key={s.no} href={`belajar?sila=${s.no}`} aria-label={`Sila ${s.no}: ${s.nama} — buka materi`}
            className="group absolute -translate-x-1/2 -translate-y-1/2" style={{ top: posisiPerisai[s.no].top, left: posisiPerisai[s.no].left }}>
            <SilaArt no={s.no} className="h-12 w-12 transition duration-200 group-hover:-translate-y-0.5 group-hover:scale-110 sm:h-16 sm:w-16" />
            <span className="pointer-events-none absolute left-1/2 top-full z-10 mt-1.5 w-max max-w-[170px] -translate-x-1/2 rounded-lg bg-ink px-2.5 py-1 text-center text-[11px] font-medium leading-snug text-bg opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-visible:opacity-100">
              Sila {s.no} · {s.lambang}
            </span>
          </a>
        ))}
      </div>
      <p className="mt-4 text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">Susunan Perisai Garuda Pancasila</p>
    </div>
  );
}

export default function Home() {
  const [rawP] = useLS("paham", []);
  const [kunjungan] = useLS("kunjungan", []);
  const paham = [...new Set((Array.isArray(rawP) ? rawP : []).filter((n) => sila.some((s) => s.no === n)))].length;
  const streak = hitungStreak(kunjungan);
  const stat = [
    [sila.length, "Sila"],
    [kuis.length, "Soal Kuis"],
    [skenario.length, "Skenario"],
    [timeline.length, "Peristiwa"],
    [kasus.length, "Studi Kasus"],
  ];
  return (
    <div className="space-y-16">
      <section className="relative overflow-hidden rounded-[2rem] border border-line bg-surface shadow-card">
        <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-accent-bright/15 blur-3xl" />
        <div className="relative grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-6 lg:p-12">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface2 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" /> Pancasila Hub
            </p>
            <h1 className={h1 + " mt-5 text-4xl leading-[1.08] sm:text-5xl lg:text-[3.35rem]"}>
              Pahami Pancasila, <span className="italic text-accent">lewat cara yang hidup</span>.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              Belajar, bermain, dan berdiskusi tentang lima sila dalam kehidupan sehari-hari — ringkas, interaktif, dan dekat dengan keseharianmu.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="belajar" className={btn + " !px-6 !py-3 text-base"}>Mulai Belajar <span aria-hidden>→</span></a>
              <a href="kuis" className={btnSoft + " !px-6 !py-3 text-base"}>Coba Kuis</a>
            </div>
            {streak > 1 && (
              <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-sm font-medium">🔥 Streak belajar <b>{streak} hari</b> · jaga terus!</p>
            )}
            {paham > 0 && (
              <div className="mt-6 max-w-sm rounded-xl border border-line bg-surface2/70 px-4 py-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted">Progres belajarmu</span>
                  <span className="font-semibold text-accent">{paham}/{sila.length} sila</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-surface">
                  <div className="h-2 rounded-full bg-gradient-to-r from-brand to-accent-bright" style={{ width: `${(paham / sila.length) * 100}%` }} />
                </div>
                <a href="belajar" className="mt-2 inline-block text-sm font-semibold text-brand hover:underline">Lanjutkan belajar →</a>
              </div>
            )}
            <div className="mt-8 grid max-w-lg grid-cols-3 gap-x-4 gap-y-4 border-t border-line pt-6 sm:grid-cols-5">
              {stat.map(([n, label]) => (
                <div key={label}>
                  <p className="font-display text-2xl font-bold leading-none text-brand">{n}</p>
                  <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-muted">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="order-first lg:order-none">
            <PerisaiSila />
          </div>
        </div>
      </section>

      <section aria-labelledby="judul-sila">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className={eyebrow}>Lima Dasar Negara</p>
            <h2 id="judul-sila" className="mt-1 font-display text-3xl font-bold tracking-tight">Mengenal Lima Sila</h2>
          </div>
          <a href="infografis" className="text-sm font-semibold text-brand hover:underline">Lihat galeri lambang →</a>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {sila.map((s) => (
            <Reveal key={s.no}>
              <a href={`belajar?sila=${s.no}`} className={c + " group flex h-full flex-col overflow-hidden !p-0 transition duration-200 hover:-translate-y-1 hover:border-brand hover:shadow-lg"}>
                <div className="flex items-center justify-between bg-surface2/70 px-4 pb-3 pt-4">
                  <SilaArt no={s.no} alt={`Lambang sila ${s.no}: ${s.lambang}`} className="h-16 w-16" />
                  <span aria-hidden className="font-display text-4xl font-bold leading-none text-ink/10">0{s.no}</span>
                </div>
                <div className="flex flex-1 flex-col p-5 pt-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">{s.kat}</span>
                  <h3 className="mt-1 font-display text-xl font-bold leading-tight">Sila {s.no}</h3>
                  <p className="mt-0.5 break-words text-sm font-medium leading-snug">{s.nama}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{s.ringkas}</p>
                  <p className="mt-4 text-sm font-semibold text-brand">Pelajari <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span></p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="judul-fitur">
        <div className="mb-6">
          <p className={eyebrow}>Ruang Belajar</p>
          <h2 id="judul-fitur" className="mt-1 font-display text-3xl font-bold tracking-tight">Jelajahi Fitur</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {fitur.map(([h, i, t, d]) => (
            <a key={h} href={h} className={c + " group flex items-start gap-3.5 transition duration-200 hover:border-brand hover:shadow-lg"}>
              <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-soft text-xl ring-1 ring-accent-bright/30">{i}</span>
              <span>
                <span className="block font-semibold leading-snug transition group-hover:text-brand">{t}</span>
                <span className="mt-0.5 block text-sm leading-relaxed text-muted">{d}</span>
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
