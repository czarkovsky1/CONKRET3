import Image from "next/image";

const industries = [
  { label: "Stacje paliw", image: "/branze/stacje-paliw.jpg" },
  { label: "Klienci indywidualni", image: "/branze/klienci-indywidualni.jpg" },
  { label: "Gospodarstwa rolne", image: "/branze/gospodarstwa-rolne.jpg" },
  { label: "Instytucje publiczne", image: "/branze/instytucje-publiczne.jpg" },
  { label: "Przedsiębiorstwa drogowe", image: "/branze/przedsiebiorstwa-drogowe.jpg" },
  { label: "Przedsiębiorstwa komunalne", image: "/branze/przedsiebiorstwa-komunalne.jpg" },
  { label: "Firmy transportowe", image: "/branze/firmy-transportowe.jpg" },
];

// Three copies of the set, each animated on its own (see .ns-marquee in theme.css).
// Two sets (≈6600px) stay on screen at the loop point, enough for any common window width.
const copies = [0, 1, 2];

/** Endless strip of industry tiles across the full window width; pauses on hover. */
export default function IndustriesStrip() {
  return (
    <div className="ns-marquee">
      {copies.map((copy) => (
        <ul key={copy} className="ns-marquee-group" aria-hidden={copy > 0 ? true : undefined}>
          {industries.map((ind) => (
            // 450 × 450 on desktop: 1.5× the old 300px width and 2× its 225px height.
            <li key={ind.label} className="ns-card flex-shrink-0 w-[280px] lg:w-[450px] mr-6">
              <div className="relative aspect-square">
                <Image
                  src={ind.image}
                  alt={copy > 0 ? "" : ind.label}
                  fill
                  // Eager: copies slide in from off-screen faster than lazy loading kicks in,
                  // which left blank tiles. All copies share the same 7 files, so this costs nothing extra.
                  loading="eager"
                  // Sync: a tile never paints before its photo is decoded, so none flashes blank.
                  decoding="sync"
                  // Pre-cut 960px squares (public/branze), served as plain files: three tiles asking
                  // the image optimiser for the same not-yet-generated size at once left some requests
                  // unanswered and their tiles blank.
                  unoptimized
                  className="object-cover"
                />
              </div>
              {/* 18px phone, 19.5px desktop (the earlier 24/26px less 25%), semibold */}
              <p className="text-[18px] lg:text-[19.5px] font-semibold leading-tight px-5 py-5">{ind.label}</p>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
