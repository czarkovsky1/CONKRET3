import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FileText, ShieldCheck, Target, Truck, Users } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Stats from "@/components/Stats";
import ContactCta from "@/components/ContactCta";

export const metadata: Metadata = {
  title: "O firmie – CONKRET",
  description:
    "Rodzinna firma z branży paliwowej działająca od 1991 roku. Hurtowa sprzedaż i terminowe dostawy paliw płynnych – poznaj CONKRET.",
};

const approach = [
  {
    Icon: Truck,
    title: "Logistyka na poziomie koncernów",
    text: "Łączymy elastyczność prywatnego przedsiębiorstwa z logistyką na poziomie największych koncernów. Dzięki dostępowi do ponad 20 Baz Paliw w całej Polsce każdego dnia zapewniamy terminowe, bezpieczne i niezawodne dostawy.",
  },
  {
    Icon: Users,
    title: "Ludzie i partnerskie relacje",
    text: "Conkret to nie tylko wysokiej jakości paliwa i rozwiązania energetyczne. To przede wszystkim ludzie oraz relacje budowane na partnerstwie i wzajemnym zaufaniu. Każdego klienta i każdą transakcję traktujemy indywidualnie.",
  },
];

const suppliers = [
  // Heights tuned per logo so they read optically equal (compact emblems vs. a wide wordmark).
  { name: "ORLEN", src: "/logos/orlen.png", w: 231, h: 209, box: "h-16 lg:h-20" },
  { name: "Aramco Fuels", src: "/logos/aramco.png", w: 365, h: 118, box: "h-10 lg:h-12" },
  { name: "BP", src: "/logos/bp.png", w: 256, h: 332, box: "h-16 lg:h-20" },
];

const values = [
  {
    Icon: Users,
    title: "Silny zespół",
    text: "W naszym teamie są najlepsi specjaliści na rynku – ludzie kreatywni, doświadczeni, pełni pasji i nowych pomysłów, gotowi na wyzwania, jakie stawia dynamicznie zmieniający się rynek.",
  },
  {
    Icon: Target,
    title: "Cele",
    text: "Naszym celem jest uczciwy i transparentny model prowadzenia działalności, który gwarantuje zaufanie, bezpieczeństwo oraz wartość dla wszystkich interesariuszy Grupy Conkret.",
  },
  {
    Icon: FileText,
    title: "Strategia podatkowa",
    text: "Stosujemy najwyższe standardy w realizacji wizji podatkowej, zapewniając prawidłową i terminową realizację obowiązków nałożonych przepisami prawa.",
  },
];

const awards = [
  { title: "Orły Orlen 2024", text: "Wyróżnienie dla najlepszych dostawców ORLEN S.A.", src: "/logos/orly-orlen.jpg", w: 211, h: 257 },
  { title: "Diamenty Forbesa", text: "Laureat edycji 2024, 2019 i 2018.", src: "/logos/forbes-diamenty-2024.png", w: 327, h: 258 },
  { title: "Fundacja Firmy Rodzinne", text: "Wspieramy rozwój przedsiębiorczości rodzinnej w Polsce.", src: "/logos/firma-rodzinna.png", w: 290, h: 265 },
  { title: "Partner Marki Lubelskie", text: "Promujemy przedsiębiorczość i jakość regionu lubelskiego.", src: "/logos/marka-lubelskie.png", w: 284, h: 253 },
];

export default function OFirmie() {
  return (
    <>
      <Header />
      <main>
        {/* 1. Hero — shorter than the home page's, same photo treatment */}
        <section className="relative flex items-end overflow-hidden bg-[var(--ns-ink)] h-[60svh] min-h-[440px] max-h-[620px]">
          <Image
            src="/o-firmie/hero-zima.jpg"
            alt="Autocysterna CONKRET na zimowej drodze"
            fill
            priority
            unoptimized
            className="object-cover object-[75%_center] lg:object-[center_65%]"
          />
          <div className="absolute inset-0 ns-hero-shade" aria-hidden="true" />
          <div className="ns-container relative pb-12 lg:pb-20 text-white">
            <h1 className="ns-display max-w-[900px]">Od 35 lat napędzamy Twój biznes</h1>
            <p className="mt-5 lg:mt-6 max-w-[640px]">Budujemy relacje oparte na zaufaniu i terminowości.</p>
          </div>
        </section>

        {/* 2. Why CONKRET — statement beside a photo, then how we work */}
        <section className="ns-section">
          <div className="ns-container">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-20 items-start">
              <div>
                {/* Pull up by the half-leading so the cap line meets the photo's top edge */}
                <h2 className="ns-h2 lg:-mt-[0.11em]">
                  Dlaczego warto wybrać <span className="text-[var(--ns-primary)]">CONKRET</span>?
                </h2>
                <p className="mt-6 text-[var(--ns-muted)]">
                  Jesteśmy firmą rodzinną, która nieprzerwanie od 1991 roku wspiera rozwój polskiego biznesu,
                  dostarczając sprawdzone rozwiązania w branży paliwowej. Od ponad 35 lat budujemy swoją pozycję
                  w oparciu o zaufanie, rodzinne wartości, rzetelność oraz najwyższe standardy obsługi klienta.
                </p>
                <p className="mt-4 text-[var(--ns-muted)]">
                  Dziś należymy do grona liderów hurtowej sprzedaży paliw płynnych w Polsce Wschodniej, a nasz
                  zasięg stale się rozszerza. Docieramy wszędzie tam, gdzie nasi klienci potrzebują niezawodnego
                  partnera.
                </p>
              </div>
              <div className="relative aspect-[4/3]">
                <Image
                  src="/o-firmie/beczka-na-stacji.jpg"
                  alt="Naczepa-cysterna CONKRET na placu firmy"
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </div>

            <div className="ns-block grid gap-10 lg:grid-cols-2 lg:gap-20">
              {approach.map(({ Icon, title, text }) => (
                <div key={title} className="border-t border-[var(--ns-card-border)] pt-6">
                  <Icon size={32} strokeWidth={1.5} className="text-[var(--ns-primary)]" aria-hidden="true" />
                  <h3 className="ns-h3 mt-5">{title}</h3>
                  <p className="mt-3 text-[var(--ns-muted)]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Numbers */}
        <div className="bg-[var(--ns-surface)]">
          <Stats />
        </div>

        {/* 4. Suppliers and the ORLEN distributor status */}
        <section className="ns-section">
          <div className="ns-container grid gap-10 lg:grid-cols-2 lg:gap-20">
            {/* Both columns end with a logo row pushed to the bottom (mt-auto), so on desktop
                all four logos share one bottom edge. */}
            <div className="flex flex-col">
              <h2 className="ns-h2">Współpracujemy z czołowymi koncernami paliwowymi</h2>
              <p className="mt-6 text-[var(--ns-muted)]">
                Oferujemy produkty pochodzące wyłącznie ze sprawdzonych źródeł.
              </p>
              <ul className="mt-auto pt-10 flex items-end gap-10 lg:gap-14">
                {suppliers.map((s) => (
                  <li key={s.name}>
                    <Image src={s.src} alt={s.name} width={s.w} height={s.h} unoptimized className={`${s.box} w-auto`} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative flex flex-col lg:border-l lg:border-[var(--ns-outline)] lg:pl-20 border-t border-[var(--ns-outline)] pt-12 lg:border-t-0 lg:pt-0">
              {/* Shield sits on the divider: centred on the top line on a phone, on the middle of the
                  vertical line on desktop. Its background cuts a gap in the line around it. */}
              <span className="absolute left-1/2 top-0 lg:left-0 lg:top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[var(--ns-bg)] p-3">
                <ShieldCheck size={32} strokeWidth={1.5} className="text-[var(--ns-primary)]" aria-hidden="true" />
              </span>
              {/* Same title style as "Logistyka na poziomie koncernów" */}
              <h3 className="ns-h3">
                Autoryzowany Dystrybutor ORLEN&nbsp;S.A.
              </h3>
              <p className="mt-6 text-[var(--ns-muted)]">
                Jako pierwsi w regionie uzyskaliśmy status Autoryzowanego Dystrybutora ORLEN S.A. w zakresie
                dystrybucji oleju opałowego Ekoterm, co potwierdza nasze kompetencje i wiarygodność.
              </p>
              <div className="mt-auto pt-10">
                <Image
                  src="/logos/ekoterm.png"
                  alt="Ekoterm"
                  width={668}
                  height={201}
                  unoptimized
                  className="h-14 lg:h-16 w-auto"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 5. Values */}
        <section className="ns-section bg-[var(--ns-surface)]">
          <div className="ns-container">
            <h2 className="ns-h2">Nasze wartości</h2>
            <div className="grid gap-10 lg:grid-cols-3 lg:gap-6 mt-10">
              {values.map(({ Icon, title, text }) => (
                <div key={title} className="border-t border-[var(--ns-card-border)] pt-6">
                  <Icon size={32} strokeWidth={1.5} className="text-[var(--ns-primary)]" aria-hidden="true" />
                  <h3 className="ns-h3 mt-5">{title}</h3>
                  <p className="mt-3 text-[var(--ns-muted)]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Partnership — photo beside the statement */}
        <section className="ns-section">
          <div className="ns-container grid gap-10 lg:grid-cols-2 lg:gap-20 items-start">
            <div className="relative aspect-[4/3]">
              <Image
                src="/o-firmie/cysterna-w-lesie.jpg"
                alt="Autocysterna CONKRET w trasie"
                fill
                unoptimized
                className="object-cover object-[65%_center]"
              />
            </div>
            <div>
              {/* Pull up by the half-leading so the cap line meets the photo's top edge */}
              <h2 className="ns-h2 lg:-mt-[0.11em]">Z nami zyskujesz partnera</h2>
              <p className="mt-6 text-[var(--ns-muted)]">
                Wybierając Conkret, zyskujesz nie tylko doświadczenie i jakość bez kompromisów, lecz przede
                wszystkim partnera, który rozumie potrzeby Twojego biznesu i każdego dnia zapewnia bezpieczeństwo
                oraz pewność współpracy.
              </p>
              <Link href="/kontakt" className="ns-btn ns-btn-primary mt-10">
                Zapytaj o ofertę
              </Link>
            </div>
          </div>
        </section>

        {/* 7. Awards */}
        <section className="ns-section bg-[var(--ns-surface)]">
          <div className="ns-container">
            <h2 className="ns-h2">Nagrody i wyróżnienia</h2>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-10">
              {awards.map((a) => (
                <li key={a.title} className="ns-card bg-[var(--ns-bg)] flex flex-col text-center">
                  <div className="h-40 flex items-center justify-center px-6 pt-6">
                    <Image
                      src={a.src}
                      alt={a.title}
                      width={a.w}
                      height={a.h}
                      unoptimized
                      className="max-h-full w-auto object-contain"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="ns-h3">{a.title}</h3>
                    <p className="mt-2 text-[var(--ns-muted)]">{a.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 8. Contact call to action */}
        <ContactCta divider={false} />
      </main>
      <Footer />
    </>
  );
}
