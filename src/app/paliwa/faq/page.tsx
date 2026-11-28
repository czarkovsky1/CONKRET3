import type { Metadata } from "next";
import { Check, Plus } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ContactCta from "@/components/ContactCta";

export const metadata: Metadata = {
  title: "FAQ – CONKRET",
  description:
    "Najczęściej zadawane pytania przez nowych klientów: minimalne zamówienie, ceny, SENT, przechowywanie paliwa i więcej.",
};

// `items`, when present, is a list shown under the paragraphs.
const faqs: { question: string; paragraphs: string[]; items?: string[] }[] = [
  {
    question: "Jakie paliwa posiadacie Państwo w ofercie?",
    paragraphs: ["W naszej ofercie znajdziecie Państwo:"],
    items: [
      "olej napędowy B7 (zawiera 7% biokomponentów)",
      "olej napędowy B0 (nie zawiera biokomponentów)",
      "olej opałowy Ekoterm",
      "benzyny Pb 95 i Pb 98",
      "olej napędowy arktyczny, zaprojektowany do pracy w ekstremalnie niskich temperaturach (nawet poniżej -30°C, a czasem do -40°C)",
    ],
  },
  {
    question: "W jaki sposób mogę złożyć zamówienie?",
    paragraphs: ["Zamówienia można składać telefonicznie, mailowo bądź osobiście w siedzibie firmy."],
  },
  {
    question: "Jaka jest różnica między olejem napędowym B0 a olejem napędowym B7?",
    paragraphs: ["B0 nie zawiera biokomponentów, natomiast B7 zawiera 7% biokomponentów w dostarczanym paliwie."],
  },
  {
    question: "Jaka jest minimalna ilość paliwa, którą można zamówić?",
    paragraphs: ["Olej dostarczamy w minimalnej ilości 500 litrów. DOSTAWA GRATIS!"],
  },
  {
    question: "Jak ustalana jest cena za litr paliwa?",
    paragraphs: [
      "Ze względu na codzienne notowania paliw na polskim rynku, pracujemy na cenie z dnia dostawy. Ostateczna cena podawana jest w dniu dostawy do klienta.",
    ],
  },
  {
    question: "Jakie dane potrzebne są do złożenia zamówienia?",
    paragraphs: [
      "Potrzebujemy nr NIP lub PESEL, imienia i nazwiska lub nazwy firmy, a dodatkowo adresu siedziby i adresu miejsca tankowania/dostawy, nr telefonu osoby kontaktowej oraz adresu e-mail w celu wysłania faktury w formie elektronicznej po dostawie.",
    ],
  },
  {
    question: "Co należy zrobić, aby zamówić olej opałowy?",
    paragraphs: [
      "Aby zamówić olej opałowy, nowy klient musi zarejestrować urządzenie grzewcze w urzędzie skarbowym, pod który podlega. Można to zrobić na dwa sposoby: przez platformę PUESC lub w formie papierowej w urzędzie skarbowym.",
      "Po rejestracji urządzenia grzewczego klient musi wygenerować kody transakcyjne. Po każdej dostawie klient winien jest zamknąć zgłoszenie SENT — do północy w dniu dostawy. Klient może ten obowiązek przenieść na nas, przekazując nam w momencie składania zamówienia niewykorzystany wcześniej kod transakcyjny.",
      "Jeśli Klient ma problemy z przebrnięciem przez procedurę SENT, nasi specjaliści służą pomocą.",
    ],
  },
  {
    question: "O czym Klient musi pamiętać zamawiając paliwo?",
    paragraphs: [
      "Należy pamiętać, że po każdej dostawie klient musi zamknąć zgłoszenie SENT, które jest nadawane do każdej dostawy oleju opałowego oraz dostaw oleju napędowego i benzyn w ilości większej niż 500 litrów. W przypadku oleju opałowego Klient ma czas do północy w dniu dostawy, a w przypadku oleju napędowego i benzyn — 24 h od dostawy.",
      "Wychodząc naprzeciw oczekiwaniom klienta, możemy to zrobić w jego imieniu, kiedy ten podpisze dla nas odpowiednie pełnomocnictwo. Wówczas po dopełnieniu wszelkich formalności nasza firma przejmuje obowiązek zamykania zgłoszeń SENT.",
    ],
  },
  {
    question: "Czy muszę mieć specjalne zbiorniki do przechowywania paliwa?",
    paragraphs: ["Tak, zbiornik musi spełniać normy dotyczące przechowywania paliw."],
  },
  {
    question: "Czy można zmienić lub anulować zamówienie?",
    paragraphs: ["Tak. Najpóźniej w dniu poprzedzającym dostawę."],
  },
  {
    question: "Czy mogę dokonywać zakupów paliwa z odroczonym terminem płatności?",
    paragraphs: [
      "Sprzedaż z odroczonym terminem płatności jest jak najbardziej możliwa. Informacje szczegółowe uzyskasz u naszego Opiekuna Klienta.",
    ],
  },
  {
    question: "Czy przechowywanie paliwa ma wpływ na jego jakość?",
    paragraphs: ["Najczęstsze problemy z jakością paliwa wynikają ze złego przechowywania. Należy pamiętać, że:"],
    items: [
      "Klienci powinni przechowywać ON w zbiornikach dwupłaszczywnowych; jeżeli przechowują w jednopłaszczywnowym, nie powinien on być narażony na promienie słoneczne.",
      "ON B7 nie powinno być przechowywane dłużej niż 6 miesięcy ze względu na zawartość estrów.",
      "Zbiornik powinien być szczelnie zamknięty, żeby nie było możliwości dostania się wody podczas opadu deszczu.",
      "Do pompowania paliwa można używać wyłącznie przewodów olejoodpornych, ponieważ inne się utleniają, powodując zanieczyszczenie oleju napędowego.",
      "Zbiornik powinien posiadać filtr paliwa, najlepiej z separatorem wody — wychwyci on skropliny powstające wewnątrz zbiornika podczas różnicy temperatur.",
    ],
  },
];

// Read down the left column, then down the right one.
const half = Math.ceil(faqs.length / 2);
const columns = [faqs.slice(0, half), faqs.slice(half)];

export default function Faq() {
  return (
    <>
      <Header />
      <main>
        {/* 1. Hero — the hair runs off the top of the original photo, so it must stay anchored to
            the top. On desktop it takes the right part only, which shows far more of it, and fades
            into the dark. It is dimmed because the bright sky would swallow the white title. */}
        <PageHero
          src="/paliwa/rozmowa-w-sloncu.jpg"
          alt="Mężczyzna w białej koszuli rozmawia przez telefon"
          title="Najczęściej zadawane pytania"
          text="przez nowych klientów"
          imageClassName="object-[80%_top] brightness-[0.7] lg:object-top lg:brightness-[0.85]"
          photoClassName="lg:left-[35%] lg:[mask-image:linear-gradient(to_right,transparent,black_50%)]"
          titleClassName=""
        />

        {/* 2. Questions — native <details>, so it works without client-side code.
            Two separate columns, so an opened answer only moves its own column. */}
        <section className="ns-section">
          <div className="ns-container grid items-start lg:grid-cols-2 lg:gap-x-20">
            {columns.map((column, i) => (
              // Stacked on a phone, the second column continues the first without a second line
              <div key={i} className="border-t border-[var(--ns-card-border)] max-lg:last:border-t-0">
                {column.map(({ question, paragraphs, items }) => (
                  <details key={question} className="group border-b border-[var(--ns-card-border)]">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[18px] lg:text-[20px] font-semibold leading-snug transition-colors hover:text-[var(--ns-primary)] [&::-webkit-details-marker]:hidden">
                      {question}
                      {/* Turns into a cross when the answer is open */}
                      <Plus
                        size={28}
                        strokeWidth={1.5}
                        className="shrink-0 text-[var(--ns-primary)] transition-transform group-open:rotate-45"
                        aria-hidden="true"
                      />
                    </summary>
                    <div className="flex flex-col gap-4 pb-6 text-[var(--ns-muted)]">
                      {paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                      {items && (
                        <ul className="flex flex-col gap-4">
                          {items.map((item) => (
                            <li key={item} className="flex gap-4">
                              {/* Nudged down so the tick sits on the first line's x-height */}
                              <Check size={22} strokeWidth={2} className="shrink-0 mt-[3px] text-[var(--ns-primary)]" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </details>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* 3. Still have a question? */}
        <ContactCta
          title="Nie znalazłeś odpowiedzi na swoje pytanie?"
          text="Skontaktuj się z naszym Opiekunem Klienta – chętnie pomożemy!"
          primaryLabel="Skontaktuj się"
        />
      </main>
      <Footer />
    </>
  );
}
