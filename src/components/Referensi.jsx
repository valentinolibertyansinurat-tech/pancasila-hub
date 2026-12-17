import { c, h1, eyebrow } from "../lib.jsx";
const L = [["BPIP – Badan Pembinaan Ideologi Pancasila", "https://bpip.go.id"], ["JDIH BPK – Peraturan Perundang-undangan", "https://peraturan.bpk.go.id"], ["Arsip Nasional Republik Indonesia", "https://anri.go.id"]];
const P = ["Pembukaan Undang-Undang Dasar Negara Republik Indonesia Tahun 1945.", "Sekretariat Negara RI. Risalah Sidang BPUPKI dan PPKI.", "Badan Pembinaan Ideologi Pancasila (BPIP). Materi dan publikasi resmi tentang Pancasila.", "Gunawan Kartapranata. Pancasila Sila 1–5 (SVG). Wikimedia Commons, domain publik."];
const G = [["Bintang (Sila 1)", "https://commons.wikimedia.org/wiki/File:Pancasila_Sila_1_Star.svg"], ["Rantai (Sila 2)", "https://commons.wikimedia.org/wiki/File:Pancasila_Sila_2_Chain.svg"], ["Pohon Beringin (Sila 3)", "https://commons.wikimedia.org/wiki/File:Pancasila_Sila_3_Banyan_Tree.svg"], ["Kepala Banteng (Sila 4)", "https://commons.wikimedia.org/wiki/File:Pancasila_Sila_4_Buffalo%27s_Head.svg"], ["Padi dan Kapas (Sila 5)", "https://commons.wikimedia.org/wiki/File:Pancasila_Sila_5_Rice_and_Cotton.svg"]];
export default function Referensi() {
  return (
    <div className="space-y-6">
      <div><p className={eyebrow}>Sumber & Teks Resmi</p><h1 className={h1 + " mt-1"}>Referensi</h1></div>
      <div className={c}><h2 className="font-bold mb-2">Sumber resmi</h2>
        <ul className="space-y-2">{L.map(([t, u]) => <li key={u}><a className="underline text-brand font-medium" href={u} target="_blank" rel="noreferrer">{t}</a></li>)}</ul></div>
      <div className={c}>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Dokumen Dasar Negara</p>
        <h2 className="mb-1 mt-1 font-display text-xl font-bold">Pembukaan UUD Negara Republik Indonesia Tahun 1945</h2>
        <p className="mb-4 text-sm text-muted">Rumusan Pancasila termuat pada alinea keempat. Ejaan disesuaikan dengan naskah resmi; untuk kebutuhan akademik, cocokkan dengan dokumen di JDIH BPK.</p>
        <blockquote className="space-y-3 border-l-4 border-accent-bright bg-surface2/60 px-4 py-3 font-display text-[0.95rem] italic leading-relaxed">
          <p>Bahwa sesungguhnya Kemerdekaan itu ialah hak segala bangsa dan oleh sebab itu, maka penjajahan di atas dunia harus dihapuskan, karena tidak sesuai dengan peri-kemanusiaan dan peri-keadilan.</p>
          <p>Dan perjuangan pergerakan kemerdekaan Indonesia telah sampailah kepada saat yang berbahagia dengan selamat sentausa mengantarkan rakyat Indonesia ke depan pintu gerbang kemerdekaan Negara Indonesia, yang merdeka, bersatu, berdaulat, adil dan makmur.</p>
          <p>Atas berkat rakhmat Allah Yang Maha Kuasa dan dengan didorongkan oleh keinginan luhur, supaya berkehidupan kebangsaan yang bebas, maka rakyat Indonesia menyatakan dengan ini kemerdekaannya.</p>
          <p>Kemudian daripada itu untuk membentuk suatu Pemerintah Negara Indonesia yang melindungi segenap bangsa Indonesia dan seluruh tumpah darah Indonesia dan untuk memajukan kesejahteraan umum, mencerdaskan kehidupan bangsa, dan ikut melaksanakan ketertiban dunia yang berdasarkan kemerdekaan, perdamaian abadi dan keadilan sosial, maka disusunlah Kemerdekaan Kebangsaan Indonesia itu dalam suatu Undang-Undang Dasar Negara Indonesia, yang terbentuk dalam suatu susunan Negara Republik Indonesia yang berkedaulatan rakyat dengan berdasar kepada Ketuhanan Yang Maha Esa, Kemanusiaan yang adil dan beradab, Persatuan Indonesia dan Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam Permusyawaratan/Perwakilan, serta dengan mewujudkan suatu Keadilan sosial bagi seluruh rakyat Indonesia.</p>
        </blockquote>
        <ul className="mt-4 space-y-1.5 text-sm">
          <li><b>Butir-butir Pancasila (36/45 butir):</b> pedoman pengamalan resmi diterbitkan BPIP — lihat <a className="font-semibold text-brand underline-offset-2 hover:underline" href="https://bpip.go.id" target="_blank" rel="noreferrer">bpip.go.id</a>. Ringkasan pengamalannya tersedia di halaman <a className="font-semibold text-brand underline-offset-2 hover:underline" href="belajar">Belajar</a>.</li>
        </ul>
      </div>
      <div className={c}><h2 className="font-bold mb-2">Daftar pustaka</h2><ol className="list-decimal pl-5 space-y-1">{P.map((p) => <li key={p}>{p}</li>)}</ol>
        <p className="text-sm mt-3">Selalu cocokkan dengan dokumen resmi untuk kebutuhan akademik.</p></div>
      <div className={c}><h2 className="font-bold mb-2">Sumber gambar lambang sila</h2>
        <ul className="space-y-2">{G.map(([t, u]) => <li key={u}><a className="underline text-brand font-medium" href={u} target="_blank" rel="noreferrer">{t}</a></li>)}</ul>
        <p className="text-sm mt-3">Karya Gunawan Kartapranata di Wikimedia Commons, berstatus domain publik (peraturan perundang-undangan Indonesia).</p></div>
    </div>
  );
}
