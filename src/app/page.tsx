import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Check,
  Cylinder,
  Droplet,
  Flame,
  Fuel,
  ShieldCheck,
  Snowflake,
  Truck,
  Warehouse,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CountUp from "@/components/CountUp";
import IndustriesStrip from "@/components/IndustriesStrip";
import CoverageMapFlat, { CoverageRegions } from "@/components/CoverageMapFlat";

const products = [
  { Icon: Fuel, name: "Olej napędowy B0 i B7", desc: "Sprawdzone paliwo dla nowoczesnych silników Diesla." },
  { Icon: Snowflake, name: "Olej napędowy arktyczny", desc: "Niezawodny rozruch i praca silnika nawet poniżej -20°C." },
  { Icon: Droplet, name: "Benzyny Pb95 i Pb98", desc: "Wydajność, ochrona silnika i efektywne spalanie." },
  { Icon: Flame, name: "Olej opałowy Ekoterm", desc: "Wydajne i niezawodne źródło ciepła dla domów i firm." },
  { Icon: Warehouse, name: "Paliwa z odbiorem własnym", desc: "Hurtowy zakup z odbiorem z baz paliw w całej Polsce." },
  { Icon: Cylinder, name: "Zbiorniki paliwowe", desc: "Bezpieczne magazynowanie paliwa w firmie i gospodarstwie." },
];

const pillars = [
  {
    Icon: Truck,
    title: "Pełna kontrola dostaw",
    desc: "Własny tabor autocystern, monitoring GPS i potwierdzenie każdej dostawy – bez niedomówień i kompromisów.",
  },
  {
    Icon: Award,
    title: "Jakość bez kompromisów",
    desc: "Współpracujemy wyłącznie z renomowanymi producentami paliw. Profesjonalizm i standardy to dla nas podstawa.",
  },
  {
    Icon: ShieldCheck,
    title: "35 lat pewności i stabilności",
    desc: "Rodzinna firma z wieloletnią tradycją. Znamy rynek i rozumiemy potrzeby naszych klientów.",
  },
];

const stats = [
  { value: 35, suffix: " lat", label: "doświadczenia w branży paliwowej" },
  { value: 3700, suffix: "", label: "stałych klientów" },
  { value: 23, suffix: " tys.", label: "dostaw rocznie" },
];

const solutions = [
  { title: "Dostawa pod same drzwi", desc: "Szybko, bezpiecznie i dokładnie tam, gdzie potrzebujesz." },
  { title: "Paliwo gwarantujące niezawodność", desc: "Optymalna praca silników, wysoka wydajność i bezawaryjne działanie." },
  { title: "Nagła dostawa? Jesteśmy gotowi", desc: "Reagujemy szybko i elastycznie. Jesteśmy po to, żeby Ci pomóc." },
  { title: "Kompleksowe wsparcie logistyczne", desc: "Od planowania po terminową realizację dostaw." },
];

const positions = ["Specjalista/ka ds. logistyki", "Kierowca autocysterny", "Główny/a księgowy/a"];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* 1. Hero — full-bleed photo */}
        <section className="relative flex items-end overflow-hidden bg-black h-[calc(100svh-64px)] lg:h-[calc(100svh-80px)] min-h-[520px] max-h-[820px]">
          <Image
            src="/hero.jpg"
            alt="Autocysterna CONKRET na zimowej drodze ekspresowej w słoneczny dzień"
            fill
            priority
            // Served as-is (1466px, 290 KB): skips the optimiser's recompression and its
            // stalled-request problem seen earlier with this hero.
            unoptimized
            // The tanker sits right of centre; on narrow screens keep it in frame.
            className="object-cover object-[72%_center] lg:object-center"
          />
          {/* Shade rising from the bottom edge, tilted slightly (15°) so it is deepest behind the
              text on the left but still reaches the bottom-right corner; the top stays bright. */}
          <div
            className="absolute inset-0 bg-[linear-gradient(15deg,rgba(0,0,0,0.8)_0%,rgba(0,0,0,0.55)_35%,rgba(0,0,0,0.15)_60%,rgba(0,0,0,0)_75%)]"
            aria-hidden="true"
          />
          <div className="ns-container relative pb-12 lg:pb-20 text-white">
            <h1 className="ns-display max-w-[880px]">Paliwo do Twojego sukcesu</h1>
            <p className="mt-5 lg:mt-6 max-w-[640px]">
              Terminowe dostawy, niezawodna jakość i pełne wsparcie logistyczne. Od 1991 roku.
            </p>
            <Link href="/paliwa/oferta" className="ns-btn ns-btn-primary mt-8 lg:mt-10">
              Poznaj ofertę
            </Link>
          </div>
        </section>

        {/* 2. Offer — feature grid */}
        <section className="ns-section">
          <div className="ns-container">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
              <div className="max-w-[760px]">
                <h2 className="ns-h2">Nasza oferta</h2>
                <p className="mt-4 text-[var(--ns-muted)]">
                  Paliwa i usługi dla firm, gospodarstw rolnych, instytucji i klientów indywidualnych.
                </p>
              </div>
              <Link href="/paliwa/oferta" className="ns-btn ns-btn-secondary self-start lg:self-auto">
                Zobacz pełną ofertę
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map(({ Icon, name, desc }) => (
                <Link
                  key={name}
                  href="/paliwa/oferta"
                  className="ns-card group flex flex-col p-6 lg:p-8 xl:p-10 hover:border-[var(--ns-primary)] transition-colors"
                >
                  <Icon size={40} strokeWidth={1.5} className="text-[var(--ns-primary)]" aria-hidden="true" />
                  <h3 className="ns-title mt-8 lg:mt-10 group-hover:text-[var(--ns-primary)] transition-colors">
                    {name}
                  </h3>
                  <p className="mt-3 text-[var(--ns-muted)]">{desc}</p>
                  <span className="ns-link mt-auto pt-8">
                    Dowiedz się więcej <ArrowRight size={18} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 3. About — photo and statement, then the three pillars */}
        <section className="ns-section bg-[var(--ns-surface)]">
          <div className="ns-container">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-20 items-start">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/o-firmie/cysterna-zima.jpg"
                  alt="Autocysterna CONKRET na zimowej drodze w słoneczny dzień"
                  fill
                  // Served as-is (1536px, 380 KB): the optimised 640px/q75 copy had to be
                  // stretched to fill the 4:3 crop and looked soft.
                  unoptimized
                  className="object-cover"
                />
              </div>
              <div>
                {/* Pull the heading up by its half-leading so the cap line meets the photo's top edge */}
                <h2 className="ns-h2 lg:-mt-[0.11em]">Od 1991 roku dostarczamy paliwa, na których można polegać</h2>
                <p className="mt-6 text-[var(--ns-muted)]">
                  Łączymy doświadczenie, niezawodność i najwyższe standardy jakości. Z nami masz paliwo do rozwoju.
                </p>
                <Link href="/o-firmie" className="ns-btn ns-btn-secondary mt-8 lg:mt-10">
                  Poznaj naszą firmę
                </Link>
              </div>
            </div>

            <div className="grid gap-10 lg:grid-cols-3 lg:gap-6 mt-10 lg:mt-20">
              {pillars.map(({ Icon, title, desc }) => (
                <div key={title} className="border-t border-[var(--ns-card-border)] pt-6">
                  <Icon size={32} strokeWidth={1.5} className="text-[var(--ns-primary)]" aria-hidden="true" />
                  <h3 className="ns-title mt-5">{title}</h3>
                  <p className="mt-3 text-[var(--ns-muted)]">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Numbers — count up from zero when they scroll into view; extra vertical room on purpose */}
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

        {/* 5. Industries — endless strip */}
        <section className="ns-section pt-0 lg:pt-0">
          <div className="ns-container">
            <div className="border-t border-[var(--ns-outline)] pt-10 lg:pt-20">
              <h2 className="ns-h2">Zaufały nam różne branże</h2>
              <p className="mt-4 mb-10 text-[var(--ns-muted)]">
                Dostarczamy paliwo stacjom, firmom, instytucjom, gospodarstwom i klientom indywidualnym.
              </p>
            </div>
          </div>
          {/* Full width: clipping the strip to the content column left a blank band on wide screens */}
          <IndustriesStrip />
        </section>

        {/* 6. Coverage and solutions: heading and intro, solutions 2 × 2, then regions beside the map.
            Extra vertical room on purpose: 180px on desktop, 90px on a phone. */}
        <section className="py-[90px] lg:py-[180px] bg-[var(--ns-surface)]">
          <div className="ns-container">
            <h2 className="ns-h2">Jesteśmy tam, gdzie nas potrzebujesz</h2>
            <p className="mt-6 text-[var(--ns-muted)]">
              Gotowe rozwiązania dla Twojego biznesu – w ośmiu województwach, od Warmii po Podkarpacie.
            </p>

            <ul className="mt-10 grid sm:grid-cols-2 gap-x-6 lg:gap-x-20">
              {solutions.map((s) => (
                <li key={s.title} className="border-b border-[var(--ns-card-border)] py-5">
                  <p className="ns-label-md leading-snug">{s.title}</p>
                  <p className="mt-2 text-[var(--ns-muted)]">{s.desc}</p>
                </li>
              ))}
            </ul>

            <div className="mt-16 lg:mt-[120px] grid gap-10 lg:grid-cols-2 lg:gap-20 items-start">
              <div>
                {/* Pull up by the half-leading so the cap line meets the top of the map */}
                <h3 className="ns-h3 mb-8 lg:-mt-[0.1em]">Województwa, do których dostarczamy</h3>
                <CoverageRegions />
                <Link href="/paliwa/proces-logistyczny" className="ns-btn ns-btn-secondary mt-10">
                  Jak realizujemy dostawy
                </Link>
              </div>
              <CoverageMapFlat />
            </div>
          </div>
        </section>

        {/* 7. Careers */}
        <section className="ns-section">
          <div className="ns-container grid gap-10 lg:grid-cols-2 lg:gap-20 items-start">
            <div className="lg:order-2 relative aspect-[4/3]">
              <Image
                src="/recruitment-handshake.jpg"
                alt="Uścisk dłoni – rekrutacja w CONKRET"
                fill
                sizes="(min-width: 1024px) 616px, calc(100vw - 48px)"
                className="object-cover"
              />
            </div>
            <div className="lg:order-1">
              {/* Pull up by the half-leading so the cap line meets the photo's top edge */}
              <h2 className="ns-h2 lg:-mt-[0.11em]">Aktywnie rekrutujemy</h2>
              <p className="mt-6 text-[var(--ns-muted)]">
                Jeśli chcesz z nami pracować, sprawdź dostępne oferty. Być może szukamy właśnie Ciebie.
              </p>
              <ul className="mt-8">
                {positions.map((p) => (
                  <li key={p} className="flex items-center gap-4 border-t border-[var(--ns-outline)] py-4">
                    <Check size={22} strokeWidth={2} className="text-[var(--ns-primary)] flex-shrink-0" aria-hidden="true" />
                    <span className="ns-label-md leading-snug">{p}</span>
                  </li>
                ))}
              </ul>
              <Link href="/kariera" className="ns-btn ns-btn-primary mt-6">
                Zobacz oferty pracy
              </Link>
            </div>
          </div>
        </section>

        {/* 8. Contact call to action */}
        <section className="ns-section pt-0 lg:pt-0">
          <div className="ns-container">
            <div className="border-t border-[var(--ns-outline)] pt-10 lg:pt-20 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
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
      </main>
      <Footer />
    </>
  );
}
