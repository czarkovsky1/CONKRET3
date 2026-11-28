import type { Metadata } from "next";
import Image from "next/image";
import { Mail, Phone, Printer } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Kontakt – CONKRET",
  description:
    "Zadzwoń lub napisz do nas. Numery sekretariatu, sprzedaży hurtowej i zamówień paliw oraz formularz kontaktowy CONKRET.",
};

const directContacts = [
  { Icon: Mail, label: "Email", value: "kontakt@conkret.pl", href: "mailto:kontakt@conkret.pl" },
  { Icon: Phone, label: "Sekretariat", value: "+48 83 342 32 55", href: "tel:+48833423255" },
  { Icon: Phone, label: "Sprzedaż hurtowa", value: "+48 601 365 352", href: "tel:+48601365352" },
];

// A fax number has no href: there is nothing useful to open.
const usefulNumbers = [
  {
    title: "Sekretariat",
    numbers: [
      { value: "+48 83 342 44 04", href: "tel:+48833424404" },
      { value: "fax +48 83 342 44 04", href: null },
    ],
  },
  {
    title: "Zamówienia z dostawą",
    numbers: [
      { value: "+48 605 255 644", href: "tel:+48605255644" },
      { value: "+48 83 342 34 03", href: "tel:+48833423403" },
    ],
  },
  {
    title: "Zamówienia z odbiorem własnym",
    numbers: [{ value: "+48 601 365 352", href: "tel:+48601365352" }],
  },
  {
    title: "Dostawa całodobowo",
    numbers: [{ value: "+48 83 342 10 18", href: "tel:+48833421018" }],
  },
];

export default function Kontakt() {
  return (
    <>
      <Header />
      <main>
        {/* 1. Hero — same size and photo treatment as "O firmie" */}
        <section className="relative flex items-end overflow-hidden bg-[var(--ns-ink)] h-[60svh] min-h-[440px] max-h-[620px]">
          <Image
            src="/kontakt/stacja-zima.jpg"
            alt="Autocysterna CONKRET na stacji paliw zimą"
            fill
            priority
            unoptimized
            // Low focal point on desktop keeps the tanker clear of the title below it.
            className="object-cover object-[55%_center] lg:object-[center_85%]"
          />
          <div className="absolute inset-0 ns-hero-shade" aria-hidden="true" />
          <div className="ns-container relative pb-12 lg:pb-20 text-white">
            {/* No width cap: one line on wide screens */}
            <h1 className="ns-display">Zadzwoń lub napisz do nas</h1>
            <p className="mt-5 lg:mt-6 max-w-[640px]">Wyślij wiadomość, a skontaktujemy się z Tobą.</p>
          </div>
        </section>

        {/* 2. Question and direct contacts beside the form */}
        <section className="ns-section">
          <div className="ns-container grid gap-10 lg:grid-cols-2 lg:gap-20 items-start">
            <div>
              {/* Pull up by the half-leading so the cap line meets the form panel's top edge */}
              <h2 className="ns-h2 lg:-mt-[0.11em]">Masz pytanie?</h2>
              <p className="mt-6 text-[var(--ns-muted)]">
                Jesteśmy tu, żeby Ci pomóc! Wypełnij formularz lub skontaktuj się z nami przez e-mail lub
                telefon. Nasz zespół obsługi klienta jest do Twojej dyspozycji, aby pomóc Ci w pełni
                wykorzystać możliwości serwisu Conkret. Niezależnie od tego, czy masz problem z zamówieniem,
                czy potrzebujesz pomocy – napisz lub zadzwoń.
              </p>
              <p className="mt-4 text-[var(--ns-muted)]">
                Każdy otrzymuje spersonalizowaną odpowiedź, więc prosimy o cierpliwość do 24 godzin w
                godzinach pracy. Nasze godziny pracy to 9–17.
              </p>

              <ul className="mt-10 border-t border-[var(--ns-card-border)]">
                {directContacts.map(({ Icon, label, value, href }) => (
                  <li key={href} className="flex items-center gap-4 py-4 border-b border-[var(--ns-card-border)]">
                    <Icon size={24} strokeWidth={1.5} className="shrink-0 text-[var(--ns-primary)]" aria-hidden="true" />
                    <p className="flex flex-wrap gap-x-3">
                      <span className="text-[var(--ns-muted)]">{label}</span>
                      <a href={href} className="font-semibold hover:text-[var(--ns-primary)] transition-colors">
                        {value}
                      </a>
                    </p>
                  </li>
                ))}
              </ul>

              <a href="tel:+48605255644" className="ns-btn ns-btn-secondary mt-10 w-full sm:w-auto">
                <Phone size={20} strokeWidth={1.75} aria-hidden="true" />
                Zadzwoń teraz
              </a>
            </div>

            <div className="bg-[var(--ns-surface)] p-6 lg:p-10">
              <h2 className="ns-h3">Wypełnij formularz!</h2>
              <ContactForm />
            </div>
          </div>
        </section>

        {/* 3. Numbers by matter */}
        <section className="ns-section pt-0 lg:pt-0">
          <div className="ns-container">
            <div className="ns-divider">
              <h2 className="ns-h2">Przydatne numery</h2>
              {/* Subgrid: the number lists start level even when one title takes two lines */}
              <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
                {usefulNumbers.map((group) => (
                  <li
                    key={group.title}
                    className="grid grid-rows-subgrid row-span-2 gap-y-5 content-start border-t border-[var(--ns-card-border)] pt-6"
                  >
                    <h3 className="ns-h3">{group.title}</h3>
                    <ul className="flex flex-col gap-3">
                      {group.numbers.map(({ value, href }) => {
                        const Icon = href ? Phone : Printer;
                        const content = (
                          <>
                            <Icon size={24} strokeWidth={1.5} className="shrink-0 text-[var(--ns-primary)]" aria-hidden="true" />
                            {value}
                          </>
                        );
                        return (
                          <li key={value}>
                            {href ? (
                              <a href={href} className="inline-flex items-center gap-3 whitespace-nowrap hover:text-[var(--ns-primary)] transition-colors">
                                {content}
                              </a>
                            ) : (
                              <span className="inline-flex items-center gap-3 whitespace-nowrap">{content}</span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
