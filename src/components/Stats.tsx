import CountUp from "@/components/CountUp";

const stats = [
  { value: 35, suffix: " lat", label: "doświadczenia w branży paliwowej" },
  { value: 3700, suffix: "", label: "stałych klientów" },
  { value: 23, suffix: " tys.", label: "dostaw rocznie" },
];

/** "CONKRET w liczbach": numbers count up from zero when they scroll into view. Extra vertical room on purpose. */
export default function Stats() {
  return (
    <section className="py-20 lg:py-40">
      <div className="ns-container">
        <h2 className="ns-h2 mb-10">
          <span className="text-[var(--ns-primary)]">CONKRET</span> w liczbach
        </h2>
        <div className="grid gap-8 lg:grid-cols-3 lg:gap-6">
          {stats.map((s) => (
            <div key={s.label}>
              {/* headline-md scale +25%: 30px on a phone, 46px at 1440px */}
              <p className="ns-h3 font-extrabold whitespace-nowrap text-[clamp(30px,24px+1.55vw,46px)]">
                <CountUp value={s.value} prefix="+" suffix={s.suffix} />
              </p>
              <p className="mt-2 text-[var(--ns-muted)]">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
