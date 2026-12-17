import img1 from "../assets/sila-1.svg";
import img2 from "../assets/sila-2.svg";
import img3 from "../assets/sila-3.svg";
import img4 from "../assets/sila-4.svg";
import img5 from "../assets/sila-5.svg";

// URL gambar per sila — dipakai komponen <SilaArt> dan unduhan canvas di Infografis.
export const silaImg = { 1: img1, 2: img2, 3: img3, 4: img4, 5: img5 };

// Lambang resmi (Wikimedia Commons, domain publik) berbentuk kotak perisai;
// beri bingkai rounded + ring agar menyatu dengan kartu terang maupun gelap.
export default function SilaArt({ no, className = "w-16 h-16", alt = "" }) {
  return (
    <img
      src={silaImg[no]}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      className={`${className} shrink-0 rounded-xl bg-white object-contain shadow-sm ring-1 ring-line`}
      draggable={false}
    />
  );
}
