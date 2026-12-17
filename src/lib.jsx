import { useEffect, useRef, useState } from "react";

// Kelas bersama agar gaya kartu, tombol, dan judul konsisten di semua halaman.
export const c = "rounded-2xl border border-line bg-surface p-5 shadow-card";
export const h1 = "font-display text-3xl md:text-4xl font-bold tracking-tight";
export const h2 = "font-display text-2xl font-bold tracking-tight";
export const eyebrow = "text-xs font-semibold uppercase tracking-[0.2em] text-accent";
export const btn = "inline-flex items-center justify-center gap-2 rounded-full bg-brand text-onbrand px-4 py-2 font-semibold transition hover:bg-brand-strong disabled:cursor-not-allowed disabled:opacity-60";
export const btnAlt = "inline-flex items-center justify-center gap-2 rounded-full bg-accent-bright text-[#3a2404] px-4 py-2 font-semibold transition hover:brightness-95";
export const btnSoft = "inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface px-4 py-2 font-semibold text-ink transition hover:border-brand hover:text-brand";
export const chip = (on) => "rounded-full border px-4 py-1.5 text-sm font-medium transition " + (on ? "border-brand bg-brand text-onbrand" : "border-line bg-surface text-ink hover:border-brand hover:text-brand");

// Tanggal lokal format YYYY-MM-DD (untuk streak & refleksi harian).
export const hariIni = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const geserHari = (tgl, delta) => {
  const d = new Date(tgl + "T12:00:00");
  d.setDate(d.getDate() + delta);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
// Streak: rangkaian hari berturut-turut sampai hari ini (atau kemarin bila hari ini belum dicatat).
export function hitungStreak(list) {
  const set = new Set(Array.isArray(list) ? list : []);
  let cur = set.has(hariIni()) ? hariIni() : geserHari(hariIni(), -1);
  let n = 0;
  while (set.has(cur)) { n++; cur = geserHari(cur, -1); }
  return n;
}
export function catatKunjungan() {
  const t = hariIni();
  const arr = ls.get("kunjungan", []);
  const bersih = Array.isArray(arr) ? arr : [];
  if (!bersih.includes(t)) ls.set("kunjungan", [...bersih, t].slice(-365));
  return [...bersih, t].includes(t) ? [...new Set([...bersih, t])] : bersih;
}
export const ls = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
export function useLS(k, d) {
  const [v, s] = useState(() => ls.get(k, d));
  useEffect(() => ls.set(k, v), [k, v]);
  return [v, s];
}
// Fisher–Yates: sort() dengan random komparator tidak terdistribusi merata.
export const shuffle = (a) => {
  const arr = [...a];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};
export function Reveal({ children }) {
  const r = useRef();
  useEffect(() => {
    const el = r.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") { el.classList.add("in"); return; }
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("in"); o.disconnect(); } });
    o.observe(el);
    return () => o.disconnect();
  }, []);
  return <div ref={r} className="rv">{children}</div>;
}
