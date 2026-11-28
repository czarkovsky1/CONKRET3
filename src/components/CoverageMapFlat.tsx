"use client";

import { HIGHLIGHTED, VOIVODESHIPS } from "@/lib/voivodeships";

// The shared path data maps longitude and latitude linearly onto a 500 × 540 box, which makes
// Poland about 14% too tall: at ~52°N a degree of longitude is only cos(52°) ≈ 0.616 of a degree
// of latitude. Squashing y by this factor restores the real proportions (about 1.06 : 1).
const Y_SCALE = 0.8756;
const HEIGHT = 540 * Y_SCALE;

/** Flat map of Poland: voivodeships we deliver to in the accent, the rest in grey. */
export default function CoverageMapFlat() {
  return (
    <svg
      viewBox={`-2 -3 504 ${HEIGHT + 6}`}
      role="img"
      aria-label="Mapa Polski z zaznaczonymi województwami, do których dostarczamy paliwo"
      className="w-full max-w-[520px] h-auto mx-auto"
    >
      <g transform={`scale(1 ${Y_SCALE})`}>
        {VOIVODESHIPS.map((v) => (
          <path
            key={v.name}
            d={v.d}
            fill={HIGHLIGHTED[v.name] ? "var(--ns-primary)" : "var(--ns-card-border)"}
            stroke="var(--ns-surface)"
            strokeWidth={2}
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>
    </svg>
  );
}

/** The voivodeships highlighted on the map, each with a square key in the accent colour. */
export function CoverageRegions() {
  const regions = Object.values(HIGHLIGHTED).map((h) => h.label);

  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
      {regions.map((r) => (
        <li key={r} className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 flex-shrink-0 bg-[var(--ns-primary)]" aria-hidden="true" />
          {r}
        </li>
      ))}
    </ul>
  );
}
