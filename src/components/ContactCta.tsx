import Link from "next/link";

/**
 * Closing call to action: heading and text on the left, stacked buttons top-aligned on the right.
 * `divider` draws a line above it, for when the section before has the same background.
 */
export default function ContactCta({ divider = true }: { divider?: boolean }) {
  return (
    <section className={divider ? "ns-section pt-0 lg:pt-0" : "ns-section"}>
      <div className="ns-container">
        <div
          className={`flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 ${
            divider ? "border-t border-[var(--ns-outline)] pt-10 lg:pt-20" : ""
          }`}
        >
          <div className="max-w-[760px]">
            {/* Pull up by the half-leading so the cap line meets the top of the buttons */}
            <h2 className="ns-h2 lg:-mt-[0.11em]">Potrzebujesz paliwa? Porozmawiajmy.</h2>
            <p className="mt-6 text-[var(--ns-muted)]">
              Przygotujemy ofertę dopasowaną do Twojej firmy, gospodarstwa lub domu.
            </p>
          </div>
          {/* Stacked; both buttons stretch to the wider one's width */}
          <div className="flex flex-col gap-4 sm:self-start lg:self-auto">
            <Link href="/kontakt" className="ns-btn ns-btn-primary">
              Zapytaj o ofertę
            </Link>
            <a href="tel:+48605255644" className="ns-btn ns-btn-secondary">
              Zadzwoń: +48 605 255 644
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
