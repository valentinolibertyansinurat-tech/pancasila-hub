# Pancasila Hub

Website edukasi Pancasila (React + Vite + Tailwind CSS v4). Statis, tanpa backend.

## Menjalankan
```bash
npm install
npm run dev      # buka alamat yang tampil (biasanya http://localhost:5173)
npm run build    # hasil di folder dist/ (siap di-host statis)
```
Butuh Node.js 18+.

Routing memakai URL bersih tanpa tanda pagar (`/belajar`, `/kuis`, `/belajar?sila=1`, dst.) berbasis History API. Saat di-host statis, aktifkan fallback SPA agar URL langsung tetap membuka aplikasi — untuk Netlify sudah tersedia `public/_redirects`; untuk Apache tambahkan rewrite ke `index.html`, dan untuk GitHub Pages atur 404 ke `index.html`.

## Struktur
- `src/components/` : satu komponen per fitur (`SilaArt.jsx` menampilkan gambar lambang sila)
- `src/assets/` : `sila-1.svg` s/d `sila-5.svg`, lambang resmi sila Pancasila (bintang, rantai, pohon beringin, kepala banteng, padi dan kapas) dari Wikimedia Commons karya Gunawan Kartapranata, domain publik — metadata Adobe Illustrator sudah dibersihkan
- `src/data/` : `sila.json`, `timeline.json`, `kuis.json`, `skenario.json`, `kasus.json`, `glosarium.json`
- localStorage: progres belajar, riwayat & statistik kuis per sila, daftar remedial, skor game, voting dan komentar, tema, kunjungan (streak), dan refleksi harian

## Mengubah konten
Edit file JSON di `src/data/`. Format soal kuis: `[sila, "soal", ["jawaban benar", "salah", "salah"], "penjelasan"]` (jawaban benar selalu di urutan pertama; diacak otomatis saat tampil).

Catatan: verifikasi ulang seluruh konten dengan sumber resmi (bpip.go.id, peraturan.bpk.go.id, anri.go.id) sebelum dipublikasikan.
