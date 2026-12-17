import { useState } from "react";
import { useLS, c, btn, btnSoft, h1, eyebrow, hariIni, hitungStreak } from "../lib.jsx";

const PROMPT = [
  "Sila apa yang paling terasa dalam keseharianmu minggu ini? Ceritakan satu momennya.",
  "Kapan terakhir kamu tidak setuju dengan seseorang tetapi tetap menghargainya? Apa yang kamu lakukan?",
  "Sikap apa yang paling sulit bagimu dari kelima sila? Mengapa?",
  "Ceritakan contoh musyawarah yang pernah kamu alami. Apa hasilnya?",
  "Bagaimana caramu memperlakukan teman yang berbeda keyakinan atau latar belakang?",
  "Adakah hak orang lain yang tanpa sengaja pernah kamu abaikan? Bagaimana memperbaikinya?",
  "Apa satu kebiasaan baik yang ingin kamu bangun bulan ini sebagai wujud sila kelima?",
  "Jika kamu menjadi pemimpin kelompok besok, keputusan apa yang akan kamu ambil secara adil? Jelaskan alasannya.",
  "Apa yang membuat persatuan di sekitarmu terasa kuat — atau justru rapuh?",
  "Tuliskan satu hal yang kamu syukuri hari ini, dan kaitkan dengan sila pertama.",
  "Kapan kamu terakhir membela teman yang dirugikan? Apa yang kamu pelajari?",
  "Bagaimana pendapatmu tentang orang yang berbeda pendapat denganmu? Apa yang tetap bisa kalian sepakati?",
  "Tantangan apa yang dihadapi bangsamu saat ini, dan sila mana yang paling relevan untuk menjawabnya?",
  "Tuliskan target kecil minggu ini untuk mengamalkan satu sila. Bagaimana caramu mengeceknya?",
];
const fmtTgl = (iso) => new Date(iso + "T12:00:00").toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

export default function Refleksi() {
  const tgl = hariIni();
  const [data, setData] = useLS("refleksi", {});
  const [kunjungan] = useLS("kunjungan", []);
  const [draf, setDraf] = useState(null);
  const [geser, setGeser] = useState(0);
  const [tersimpan, setTersimpan] = useState(false);
  const [msg, setMsg] = useState("");
  const obj = data && typeof data === "object" ? data : {};
  const idxPrompt = Math.abs(Math.floor(new Date(tgl + "T12:00:00") / 86400000)) % PROMPT.length;
  const prompt = PROMPT[(idxPrompt + geser) % PROMPT.length];
  const isi = draf === null ? (obj[tgl] || "") : draf;
  const riwayat = Object.keys(obj).sort().reverse();
  const simpan = () => {
    const t = isi.trim();
    if (!t) { setMsg("Tulis dulu refleksimu sebelum menyimpan."); return; }
    setData({ ...obj, [tgl]: t.slice(0, 500) });
    setDraf(null); setTersimpan(true); setMsg("Refleksi tersimpan di perangkat ini. 🎉");
  };
  const hapus = (k) => { const n = { ...obj }; delete n[k]; setData(n); if (k === tgl) setDraf(""); setMsg("Catatan dihapus."); };
  return (
    <div className="space-y-8">
      <header>
        <p className={eyebrow}>Jurnal Harian</p>
        <h1 className={h1 + " mt-1"}>Refleksi Harian</h1>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          <span className="rounded-full border border-line bg-surface px-3 py-1.5 font-medium">🔥 Streak kunjungan: <b>{hitungStreak(kunjungan)} hari</b></span>
          <span className="rounded-full border border-line bg-surface px-3 py-1.5 font-medium">📔 {riwayat.length} catatan tersimpan</span>
          <span className="text-muted">{fmtTgl(tgl)}</span>
        </div>
      </header>

      <form className={c} onSubmit={(e) => { e.preventDefault(); simpan(); }}>
        <h2 className="font-display text-xl font-bold">Pertanyaan hari ini</h2>
        <p className="mt-2 border-l-4 border-accent-bright bg-surface2/70 px-4 py-3 font-display text-lg italic leading-relaxed">{prompt}</p>
        <label htmlFor="refleksi-input" className="mt-4 block text-sm font-semibold">Tulis refleksimu</label>
        <textarea id="refleksi-input" rows={5} maxLength={500} value={isi} onChange={(e) => { setDraf(e.target.value); setTersimpan(false); }} placeholder="Tulis dengan jujur — tidak dinilai, hanya untuk dirimu sendiri…"
          className="mt-1 w-full rounded-xl border border-line bg-surface px-3 py-2.5 leading-relaxed outline-none placeholder:text-muted focus:border-brand" />
        <div className="mt-1 flex items-center justify-between gap-2 text-xs text-muted">
          <span aria-live="polite">{msg || (tersimpan ? "Sudah tersimpan ✓" : "Tersimpan hanya di perangkat ini (localStorage).")}</span>
          <span>{isi.length}/500</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="submit" className={btn}>Simpan Refleksi</button>
          <button type="button" className={btnSoft} onClick={() => { setGeser((g) => g + 1); setMsg(""); }}>Prompt Lain…</button>
        </div>
      </form>

      <section aria-labelledby="judul-riwayat">
        <h2 id="judul-riwayat" className="font-display text-2xl font-bold">Riwayat Refleksi</h2>
        {riwayat.length === 0 ? (
          <div className={c + " mt-3 text-center text-muted"}>
            <p className="text-3xl" aria-hidden>📔</p>
            <p className="mt-2">Belum ada catatan. Mulai dari pertanyaan hari ini di atas.</p>
          </div>
        ) : (
          <ul className="mt-3 space-y-3">
            {riwayat.map((k) => (
              <li key={k} className={c}>
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-semibold text-accent">{fmtTgl(k)}</p>
                  <button onClick={() => hapus(k)} className="shrink-0 rounded-full border border-line px-2.5 py-1 text-xs font-semibold transition hover:border-brand hover:text-brand">Hapus</button>
                </div>
                <p className="mt-2 whitespace-pre-wrap leading-relaxed">{obj[k]}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
