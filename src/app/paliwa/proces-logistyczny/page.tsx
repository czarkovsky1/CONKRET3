import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ContactCta from "@/components/ContactCta";

export const metadata: Metadata = {
  title: "Proces logistyczny – CONKRET",
  description: "Zobacz, jak przebiega dostawa – od zamówienia po opiekę posprzedażową.",
};

const steps = [
  {
    title: "Przyjęcie zamówienia i weryfikacja",
    paragraphs: [
      "W trakcie otrzymywania zamówienia potwierdzamy wszystkie niezbędne informacje dotyczące rodzaju produktu, ilości oraz miejsca dostawy.",
      "W przypadku nowych Klientów pomagamy przejść przez formalności związane z pierwszą realizacją zamówienia, w tym przygotowaniem danych niezbędnych do obsługi dostawy i dokumentacji sprzedażowej.",
      "Przy dostawach oleju opałowego wymagane jest wcześniejsze zgłoszenie urządzenia grzewczego do właściwego urzędu skarbowego.",
    ],
  },
  {
    title: "Planowanie i organizacja transportu",
    paragraphs: [
      "Nasz dział logistyki planuje dostawy z uwzględnieniem preferowanego terminu realizacji, miejsca dostawy oraz optymalizacji tras.",
      "Dzięki własnej flocie autocystern i sprawnemu systemowi planowania możemy zapewnić terminowe dostawy nawet w okresach zwiększonego zapotrzebowania.",
    ],
  },
  {
    title: "Bezpieczna dostawa i dokumentacja",
    paragraphs: [
      "Dostawa realizowana jest przez doświadczonych kierowców zgodnie z ustalonym harmonogramem. Po zakończeniu rozładunku Klient otrzymuje dokument potwierdzający dostawę, będący podstawą do wystawienia faktury lub paragonu.",
      "Każda dostawa objęta jest systemem SENT. W przypadku oleju opałowego zgłoszenie należy zamknąć do północy w dniu dostawy, natomiast dla oleju napędowego i benzyn – w ciągu 24 godzin od realizacji dostawy.",
    ],
  },
  {
    title: "Przekazanie dokumentów sprzedażowych",
    paragraphs: [
      "Dokumenty sprzedażowe przekazywane są do systemu KSeF oraz równolegle wysyłane drogą elektroniczną.",
      "Dzięki temu Klient otrzymuje pełną dokumentację w szybki i wygodny sposób.",
    ],
  },
  {
    title: "Opieka posprzedażowa i wsparcie",
    paragraphs: [
      "Nasz zespół pozostaje do dyspozycji Klienta również po zakończonej dostawie.",
      "Zapewniamy wsparcie w zakresie rozliczeń, dokumentów oraz wszelkich pytań dotyczących zamówień i realizacji dostaw.",
    ],
  },
  {
    title: "Długofalowa współpraca",
    paragraphs: [
      "Stawiamy na budowanie trwałych relacji opartych na zaufaniu, terminowości i wysokiej jakości usług.",
      "Dzięki elastycznemu podejściu dopasowujemy się do indywidualnych potrzeb każdego Klienta, zapewniając stabilne i niezawodne wsparcie w codziennej działalności.",
    ],
  },
];

export default function ProcesLogistyczny() {
  return (
    <>
      <Header />
      <main>
        {/* 1. Hero — framed to keep both rows of trucks in view, and dimmed (more on a phone, where
            the text lies right on the white trailers) so the white text stays readable */}
        <PageHero
          src="/paliwa/parking-ciezarowek.jpg"
          alt="Ciężarówki na parkingu widziane z góry"
          title="Proces logistyczny"
          text="Budujemy relacje oparte na zaufaniu i terminowości. Każdy etap współpracy został zaprojektowany tak, aby zapewnić niezawodność, bezpieczeństwo i pełną przejrzystość realizacji dostaw."
          imageClassName="object-[center_45%] brightness-[0.65] lg:brightness-[0.85]"
          titleClassName=""
        />

        {/* 2. The six steps, in order */}
        <section className="ns-section">
          <div className="ns-container">
            <ol className="grid gap-x-6 gap-y-10 lg:gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
              {steps.map(({ title, paragraphs }, i) => (
                <li key={title} className="border-t border-[var(--ns-card-border)] pt-6">
                  {/* The list already numbers the steps for screen readers */}
                  <span className="block text-5xl font-extrabold leading-none text-[var(--ns-primary)]" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="ns-h3 mt-5">{title}</h3>
                  {paragraphs.map((p) => (
                    <p key={p} className="mt-3 text-[var(--ns-muted)]">
                      {p}
                    </p>
                  ))}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 3. Contact call to action */}
        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
