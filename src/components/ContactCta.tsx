import Link from "next/link";

/**
 * Closing call to action: heading and text on the left, stacked buttons top-aligned on the right.
 * `divider` draws a line above it, for when the section before has the same background.
 */
export default function ContactCta({
  divider = true,
  title = "Potrzebujesz paliwa? Porozmawiajmy.",
  text = "Przygotujemy ofertę dopasowaną do Twojej firmy, gospodarstwa lub domu.",
  primaryLabel = "Zapytaj o ofertę",
}: {
  divider?: boolean;
  title?: string;
  text?: string;
  primaryLabel?: string;
}) {
  return (
    <section className={divider ? "ns-section pt-0 lg:pt-0" : "ns-section"}>
      <div className="ns-container">
        <div
          className={`flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10 ${divider ? "ns-divider" : ""}`}
        >
          <div className="max-w-[760px]">
            {/* Pull up by the half-leading so the cap line meets the top of the buttons */}
            <h2 className="ns-h2 lg:-mt-[0.11em]">{title}</h2>
            <p className="mt-6 text-[var(--ns-muted)]">{text}</p>
          </div>
          {/* Stacked; both buttons stretch to the wider one's width */}
          <div className="flex flex-col gap-4 sm:self-start lg:self-auto">
            <Link href="/kontakt" className="ns-btn ns-btn-primary">
              {primaryLabel}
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
