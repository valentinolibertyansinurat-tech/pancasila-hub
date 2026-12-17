import { useEffect, useState } from "react";
import { ls, btn, catatKunjungan } from "./lib.jsx";
import Home from "./components/Home.jsx";
import Belajar from "./components/Belajar.jsx";
import Timeline from "./components/Timeline.jsx";
import Kuis from "./components/Kuis.jsx";
import Game from "./components/Game.jsx";
import Kasus from "./components/Kasus.jsx";
import Infografis from "./components/Infografis.jsx";
import Referensi from "./components/Referensi.jsx";
import Progres from "./components/Progres.jsx";
import Cari from "./components/Cari.jsx";
import Glosarium from "./components/Glosarium.jsx";
import Refleksi from "./components/Refleksi.jsx";
const M = [["", "Beranda", Home], ["belajar", "Belajar", Belajar], ["progres", "Progres", Progres], ["timeline", "Timeline", Timeline], ["kuis", "Kuis", Kuis],
  ["game", "Game", Game], ["kasus", "Studi Kasus", Kasus], ["refleksi", "Refleksi", Refleksi], ["infografis", "Infografis", Infografis], ["glosarium", "Glosarium", Glosarium], ["cari", "Cari", Cari], ["referensi", "Referensi", Referensi]];
const kunciRute = new Set(M.map((m) => m[0]));
// URL bersih tanpa tanda pagar: /belajar, /kuis, dst. URL lama #/belajar
// diarahkan ulang sekali di sini agar tautan lama tetap berfungsi.
function parsePath() {
  if (location.hash.startsWith("#/")) {
    try { history.replaceState({}, "", location.hash.slice(1)); } catch {}
  }
  const seg = location.pathname.split("/").filter(Boolean).map((s) => s.replace(/\.html$/, ""));
  if (seg.length === 0 || seg[seg.length - 1] === "index") return "";
  // Dukung subpath hosting (mis. GitHub Pages /pancasila-hub/belajar):
  // rute adalah segmen pertama yang cocok dengan kunci rute.
  const ketemu = seg.find((s) => kunciRute.has(s) && s !== "");
  if (ketemu) return ketemu;
  // Satu segmen tak dikenal = direktori dasar hosting (mis. /pancasila-hub) -> Beranda.
  if (seg.length === 1) return "";
  return `__404__:${seg[seg.length - 1]}`;
}
const ruteDariPath = (path) => {
  const seg = path.split("/").filter(Boolean).map((s) => s.replace(/\.html$/, ""));
  if (seg.length === 0) return "";
  const ketemu = seg.find((s) => kunciRute.has(s) && s !== "");
  if (ketemu) return ketemu;
  return seg.length === 1 ? "" : null;
};

function Monogram({ kecil = false }) {
  return (
    <span aria-hidden className={"grid shrink-0 place-items-center rounded-xl bg-brand text-accent-bright shadow-sm ring-1 ring-accent-bright/40 " + (kecil ? "h-8 w-8 text-sm" : "h-10 w-10 text-lg")}>★</span>
  );
}

// Navigasi utama yang ringkas: sisanya dikelompokkan dalam dropdown.
const MENU_BELAJAR = [["belajar", "📖", "Belajar 5 Sila"], ["timeline", "🕰️", "Timeline Sejarah"], ["glosarium", "📖", "Glosarium"], ["referensi", "📚", "Teks & Referensi"]];
const MENU_LATIHAN = [["kuis", "📝", "Kuis & Remedial"], ["game", "🎮", "Game Skenario"], ["kasus", "💬", "Studi Kasus"], ["refleksi", "📔", "Refleksi Harian"]];
const MENU_JELAJAHI = [["progres", "📊", "Progres & Pencapaian"], ["cari", "🔍", "Pencarian"], ["infografis", "🖼️", "Infografis & Poster"]];

function MenuDropdown({ id, label, items, h, open, setOpen }) {
  const aktif = items.some(([k]) => k === h);
  const buka = open === id;
  return (
    <div className="relative" data-menu={id}>
      <button type="button" aria-haspopup="menu" aria-expanded={buka} onClick={() => setOpen(buka ? null : id)}
        className={"flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition " + (aktif || buka ? "bg-brand-soft text-brand" : "text-muted hover:bg-surface2 hover:text-ink")}>
        {label}
        <span aria-hidden className={"text-[10px] transition-transform " + (buka ? "rotate-180" : "")}>▾</span>
      </button>
      {buka && (
        <div role="menu" className="absolute left-0 top-full z-40 mt-1.5 w-64 origin-top-left rounded-2xl border border-line bg-surface p-1.5 shadow-xl">
          {items.map(([k, ikon, t]) => (
            <a key={k} role="menuitem" href={k} aria-current={h === k ? "page" : undefined} onClick={() => setOpen(null)}
              className={"flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition " + (h === k ? "bg-brand-soft font-semibold text-brand" : "hover:bg-surface2")}>
              <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface2 text-base">{ikon}</span>
              {t}
              {h === k && <span aria-hidden className="ml-auto text-brand">✓</span>}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [h, setH] = useState(parsePath);
  const [dark, setDark] = useState(() => ls.get("dark", matchMedia("(prefers-color-scheme: dark)").matches));
  const [menu, setMenu] = useState(null);
  const [menuMobile, setMenuMobile] = useState(false);
  useEffect(() => {
    const onPop = () => { setH(parsePath()); setMenu(null); setMenuMobile(false); scrollTo(0, 0); };
    // Tangkap klik tautan internal agar navigasi tetap mulus tanpa reload & tanpa #.
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.("a[href]");
      if (!a || (a.target && a.target !== "_self")) return;
      let url;
      try { url = new URL(a.getAttribute("href"), location.href); } catch { return; }
      if (url.origin !== location.origin) return;
      const rute = ruteDariPath(url.pathname);
      const keBeranda = url.pathname === "/" || url.pathname === ".";
      if (rute === null && !keBeranda) return;
      e.preventDefault();
      const tujuan = url.pathname + url.search;
      if (tujuan !== location.pathname + location.search) history.pushState({}, "", tujuan);
      setH(parsePath()); setMenu(null); setMenuMobile(false); scrollTo(0, 0);
      dispatchEvent(new PopStateEvent("popstate"));
    };
    addEventListener("popstate", onPop);
    document.addEventListener("click", onClick);
    return () => { removeEventListener("popstate", onPop); document.removeEventListener("click", onClick); };
  }, []);
  useEffect(() => {
    const tutup = (e) => { if (!e.target.closest("[data-menu]")) setMenu(null); };
    const esc = (e) => { if (e.key === "Escape") { setMenu(null); setMenuMobile(false); } };
    document.addEventListener("click", tutup);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("click", tutup); document.removeEventListener("keydown", esc); };
  }, []);
  useEffect(() => { document.documentElement.classList.toggle("dark", dark); ls.set("dark", dark); }, [dark]);
  useEffect(() => { catatKunjungan(); }, []);
  const found = M.find((m) => m[0] === h);
  useEffect(() => {
    document.title = found ? `${found[1]} — Pancasila Hub` : "Halaman tidak ditemukan — Pancasila Hub";
  }, [found]);
  const P = found ? found[2] : () => (
    <div className="py-16 text-center">
      <p className="text-5xl" aria-hidden>🧭</p>
      <h1 className="mt-4 font-display text-3xl font-bold">Halaman tidak ditemukan</h1>
      <p className="mt-2 text-muted">Alamat <code className="rounded bg-surface2 px-1.5 py-0.5">/{h.split(":")[1] || h}</code> tidak ada di situs ini.</p>
      <a href="." className={btn + " mt-6 !px-6 !py-3"}>Kembali ke Beranda</a>
    </div>
  );
  return (
    <div className="flex min-h-screen flex-col bg-bg text-ink">
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main").focus(); }}
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-accent-bright focus:px-3 focus:py-2 focus:text-[#3a2404]">Lewati ke konten</a>
      <header className="sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur-md">
        <div aria-hidden className="h-1 bg-gradient-to-r from-brand via-accent-bright to-brand" />
        <nav aria-label="Utama" className="mx-auto flex max-w-6xl items-center gap-1.5 px-3 py-2.5 sm:px-4">
          <a href="." className="mr-1 flex shrink-0 items-center gap-2.5 lg:mr-3">
            <Monogram />
            <span className="flex flex-col leading-tight">
              <span className="whitespace-nowrap font-display text-lg font-bold tracking-tight">Pancasila Hub</span>
              <span className="hidden text-[10px] font-semibold uppercase tracking-[0.22em] text-accent lg:block">Edukasi Pancasila</span>
            </span>
          </a>
          {/* Desktop: link utama + dropdown */}
          <div className="ml-auto hidden items-center gap-0.5 md:flex">
            <a href="." aria-current={h === "" ? "page" : undefined}
              className={"whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition " + (h === "" ? "bg-brand text-onbrand" : "text-muted hover:bg-surface2 hover:text-ink")}>Beranda</a>
            <MenuDropdown id="belajar" label="Belajar" items={MENU_BELAJAR} h={h} open={menu} setOpen={setMenu} />
            <MenuDropdown id="latihan" label="Latihan" items={MENU_LATIHAN} h={h} open={menu} setOpen={setMenu} />
            <MenuDropdown id="jelajahi" label="Jelajahi" items={MENU_JELAJAHI} h={h} open={menu} setOpen={setMenu} />
            <a href="cari" aria-label="Pencarian" title="Pencarian"
              className={"ml-1 grid h-9 w-9 place-items-center rounded-full text-base transition " + (h === "cari" ? "bg-brand text-onbrand" : "text-muted hover:bg-surface2 hover:text-ink")}>🔍</a>
          </div>
          {/* Ponsel: tombol hamburger */}
          <button type="button" className="ml-auto grid h-9 w-9 place-items-center rounded-full border border-line bg-surface text-base md:hidden"
            aria-haspopup="menu" aria-expanded={menuMobile} aria-label="Buka menu navigasi" onClick={() => setMenuMobile(!menuMobile)}>{menuMobile ? "✕" : "☰"}</button>
          <button onClick={() => setDark(!dark)} aria-label="Ganti mode terang/gelap" title="Ganti mode terang/gelap"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-surface text-base transition hover:border-brand">{dark ? "☀️" : "🌙"}</button>
        </nav>
        {/* Panel menu ponsel */}
        {menuMobile && (
          <div className="border-t border-line bg-surface px-3 py-3 md:hidden">
            <nav aria-label="Menu seluler" className="grid grid-cols-2 gap-1.5">
              {M.map(([k, t]) => (
                <a key={k || "beranda"} href={k ? k : "."} aria-current={h === k ? "page" : undefined} onClick={() => setMenuMobile(false)}
                  className={"rounded-xl px-3 py-2.5 text-sm font-medium transition " + (h === k ? "bg-brand text-onbrand" : "bg-surface2/60 hover:bg-surface2")}>{t}</a>
              ))}
            </nav>
          </div>
        )}
      </header>
      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 outline-none md:px-8 md:py-12"><P /></main>
      <footer className="mt-10 border-t border-line bg-surface/60">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between md:px-8">
          <div className="flex items-start gap-3">
            <Monogram kecil />
            <div>
              <p className="font-display text-base font-bold text-ink">Pancasila Hub</p>
              <p>Media belajar mandiri. Rujukan resmi: <a className="font-medium text-brand underline-offset-2 hover:underline" href="https://bpip.go.id" target="_blank" rel="noreferrer">bpip.go.id</a></p>
            </div>
          </div>
          <nav aria-label="Tautan footer" className="flex flex-wrap gap-x-4 gap-y-1">
            {M.slice(1).map(([k, t]) => <a key={k} href={k} className="transition hover:text-brand hover:underline">{t}</a>)}
          </nav>
        </div>
        <p className="mx-auto max-w-6xl px-4 pb-6 text-center text-xs text-muted md:px-8">Ilustrasi lambang sila: Gunawan Kartapranata (Wikimedia Commons, domain publik) · Materi bersifat ringkas dan perlu diverifikasi dengan sumber resmi.</p>
      </footer>
    </div>
  );
}
