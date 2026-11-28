import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cylinder, Droplet, Flame, Fuel, Snowflake, Truck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ContactCta from "@/components/ContactCta";

export const metadata: Metadata = {
  title: "Oferta paliw – CONKRET",
  description:
    "Olej napędowy B0, B7 i arktyczny, benzyny Pb95 i Pb98, olej opałowy Ekoterm, zbiorniki paliwowe, transport i paliwa z odbiorem własnym.",
};

const products = [
  {
    Icon: Droplet,
    title: "Olej napędowy B0 i B7",
    lead: "Sprawdzone paliwo dla nowoczesnych silników Diesla",
    text: "Oferujemy wysokiej jakości olej napędowy B0 i B7, spełniający obowiązujące normy jakościowe oraz wymagania nowoczesnych silników Diesla. B7 to standardowe paliwo dla większości pojazdów, natomiast B0 jest rekomendowany do długotrwałego magazynowania, maszyn specjalistycznych oraz zastosowań wymagających paliwa bez biokomponentów.",
  },
  {
    Icon: Snowflake,
    title: "Olej napędowy arktyczny",
    lead: "Niezawodność nawet podczas silnych mrozów",
    text: "Paliwo o doskonałych właściwościach niskotemperaturowych, przeznaczone do pracy w temperaturach poniżej -20°C. Zapewnia bezproblemowy rozruch, stabilną pracę silnika oraz skuteczną ochronę układu paliwowego nawet w najtrudniejszych warunkach zimowych.",
  },
  {
    Icon: Fuel,
    title: "Benzyny Pb95 i Pb98",
    lead: "Wydajność, ochrona i efektywne spalanie",
    text: "Benzyny bezołowiowe PB95 i PB98 zapewniają stabilną pracę silnika, optymalne spalanie oraz wysoką wydajność. PB98 rekomendowana jest do jednostek o wyższych wymaganiach oktanowych, gwarantując maksymalne osiągi i bezpieczeństwo eksploatacji.",
  },
  {
    Icon: Flame,
    title: "Olej opałowy Ekoterm",
    lead: "Wydajne i niezawodne źródło ciepła",
    text: "Nowoczesny olej opałowy przeznaczony do ogrzewania domów, firm i obiektów przemysłowych oraz zasilania procesów technologicznych. Stanowi wydajną i niezawodną alternatywę dla gazu ziemnego, zapewniając efektywne spalanie, ochronę instalacji grzewczych oraz niższe koszty eksploatacji.",
  },
  {
    Icon: Cylinder,
    title: "Zbiorniki paliwowe",
    lead: "Bezpieczne magazynowanie paliwa",
    text: "Oferujemy praktyczne rozwiązania do wygodnego i bezpiecznego przechowywania paliw płynnych. Nasze zbiorniki spełniają rygorystyczne normy środowiskowe, zapewniając pełną kontrolę nad zapasami i optymalizację kosztów w Twoim gospodarstwie lub firmie.",
  },
  {
    Icon: Truck,
    title: "Usługi transportowe",
    lead: "Terminowe dostawy paliw",
    text: "Realizujemy terminowe i bezpieczne dostawy paliw własną flotą. Dzięki systemom GPS i certyfikowanym urządzeniom pomiarowym, gwarantujemy pełną transparentność oraz precyzję każdej zrealizowanej dostawy.",
  },
];

const moreLinks = [
  {
    href: "/paliwa/proces-logistyczny",
    title: "Proces logistyczny",
    text: "Zobacz, jak przebiega dostawa – od zamówienia po opiekę posprzedażową.",
  },
  {
    href: "/paliwa/faq",
    title: "Najczęstsze pytania",
    text: "Minimalne zamówienie, ceny, SENT, przechowywanie paliwa i więcej.",
  },
];

export default function PaliwaOferta() {
  return (
    <>
      <Header />
      <main>
        {/* 1. Hero */}
        <PageHero
          src="/paliwa/cysterna-zima.jpg"
          alt="Autocysterna CONKRET na zimowej drodze"
          title="Sprawdzone rozwiązania paliwowe"
          text="Oferujemy zakres produktów i usług, które gwarantują niezawodność, oszczędność i pełną elastyczność współpracy."
          imageClassName="object-[70%_center] lg:object-[center_70%]"
        />

        {/* 2. Products and services — everything visible at once, no flip cards */}
        <section className="ns-section">
          <div className="ns-container">
            <h2 className="ns-h2">Paliwa i usługi</h2>
            <ul className="mt-10 grid gap-x-6 gap-y-10 lg:gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
              {products.map(({ Icon, title, lead, text }) => (
                <li key={title} className="group border-b border-[var(--ns-card-border)] pb-6">
                  <Icon size={32} strokeWidth={1.5} className="text-[var(--ns-primary)]" aria-hidden="true" />
                  <h3 className="ns-h3 mt-5 group-hover:text-[var(--ns-primary)] transition-colors">{title}</h3>
                  <p className="mt-3 font-semibold">{lead}</p>
                  <p className="mt-3 text-[var(--ns-muted)]">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. Own pickup — photo of a fuel depot beside the offer */}
        <section className="ns-section bg-[var(--ns-surface)]">
          <div className="ns-container grid gap-10 lg:grid-cols-2 lg:gap-20 items-start">
            <div className="relative aspect-[4/3]">
              <Image
                src="/paliwa/baza-paliw.jpg"
                alt="Zbiorniki bazy paliw nocą"
                fill
                unoptimized
                className="object-cover object-[65%_center]"
              />
            </div>
            <div>
              {/* Pull up by the half-leading so the cap line meets the photo's top edge */}
              <h2 className="ns-h2 lg:-mt-[0.11em]">Paliwa z odbiorem własnym</h2>
              <p className="mt-6 ns-label-md leading-snug">Elastyczne rozwiązanie dla biznesu</p>
              <p className="mt-6 text-[var(--ns-muted)]">
                Prowadzimy hurtową sprzedaż paliw płynnych z odbiorem własnym Klienta z baz paliw zlokalizowanych
                w całej Polsce. To idealna opcja dla firm posiadających własną logistykę, które cenią sobie
                niezależność, szybkość działania oraz atrakcyjne warunki zakupu hurtowego.
              </p>
              <a href="tel:+48601365352" className="ns-btn ns-btn-primary mt-10">
                Zamów: +48 601 365 352
              </a>
            </div>
          </div>
        </section>

        {/* 4. The other fuel pages */}
        <section className="ns-section">
          <div className="ns-container grid gap-6 lg:grid-cols-2">
            {moreLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="group ns-card flex flex-col p-6 lg:p-10 transition-colors hover:border-[var(--ns-primary)] focus-visible:border-[var(--ns-primary)]"
              >
                <h2 className="ns-h3 group-hover:text-[var(--ns-primary)] transition-colors">{l.title}</h2>
                <p className="mt-3 text-[var(--ns-muted)]">{l.text}</p>
                <span className="ns-link mt-6">
                  Dowiedz się więcej
                  <ArrowRight size={20} strokeWidth={2} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 5. Contact call to action */}
        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
