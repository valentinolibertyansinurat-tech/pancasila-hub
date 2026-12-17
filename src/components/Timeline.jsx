import { useState } from "react";
import T from "../data/timeline.json";
import { Reveal, c, btnAlt, h1, eyebrow } from "../lib.jsx";
export default function Timeline() {
  const [o, setO] = useState(0);
  const semuaTerbuka = o === "semua";
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <p className={eyebrow}>Perjalanan Sejarah</p><h1 className={h1 + " mt-1"}>Timeline Sejarah</h1>
        <button className={btnAlt} onClick={() => setO(semuaTerbuka ? null : "semua")}>{semuaTerbuka ? "Tutup semua" : "Buka semua"}</button>
      </div>
      <p className="mt-2 text-muted">Klik peristiwa untuk membaca detailnya.</p>
      <ol className="mt-6 border-l-4 border-accent-bright ml-3 space-y-6">
        {T.map((e, i) => (
          <li key={i} className="ml-6 relative">
            <span className="absolute -left-[34px] top-3 h-4 w-4 rounded-full bg-brand ring-4 ring-accent-bright" aria-hidden />
            <Reveal>
              <div className={c}>
                <button className="w-full text-left" aria-expanded={semuaTerbuka || o === i} onClick={() => setO(o === i && !semuaTerbuka ? null : i)}>
                  <span className="text-sm font-semibold text-brand">{e.tanggal}</span><br /><b>{e.judul}</b>
                </button>
                {(semuaTerbuka || o === i) && (
                  <div className="mt-3 space-y-2">
                    <p>{e.detail}</p>
                    {e.tokoh && <p><b>Tokoh:</b> {e.tokoh}</p>}
                    {e.dokumen && <p><b>Dokumen:</b> {e.dokumen}</p>}
                  </div>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
