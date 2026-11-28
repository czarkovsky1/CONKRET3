// Job offers. Static for now; when a CMS (e.g. Sanity) is added, only getJobs/getJobBySlug change.

export interface JobSection {
  title: string;
  items: string[];
}

export interface JobOffer {
  slug: string;
  title: string;
  location: string;
  /** Short summary for the list on /kariera and the top of the offer page. */
  description: string;
  sections: JobSection[];
  /** Photo behind the title on the offer page; `position` holds Tailwind focal-point classes. */
  hero: { src: string; alt: string; position: string };
  applicationEmail: string;
  isActive: boolean;
}

const jobs: JobOffer[] = [
  {
    slug: "specjalista-ds-logistyki",
    hero: {
      src: "/kariera/oferta-logistyka.jpg",
      alt: "Specjalistka ds. logistyki planuje trasy na dwóch monitorach",
      position: "object-[85%_center] lg:object-[center_58%]",
    },
    title: "Specjalista ds. logistyki",
    location: "Biała Podlaska",
    description:
      "Szukamy rzetelnej osoby do planowania transportu i budowania relacji z kontrahentami. Oferujemy pewną pracę stacjonarną (UoP), atrakcyjne zarobki oraz możliwość elastycznego czasu pracy.",
    applicationEmail: "rekrutacja@conkret.pl",
    isActive: true,
    sections: [
      {
        title: "Twój zakres obowiązków",
        items: [
          "Planowanie oraz koordynowanie tras kierowców",
          "Kontaktowanie się z kontrahentami",
          "Pozyskiwanie nowych klientów",
          "Obsługa klientów telefoniczna i bezpośrednia",
        ],
      },
      {
        title: "Nasze wymagania",
        items: [
          "Wykształcenie kierunkowe",
          "Min. 3-letnie doświadczenie na podobnym stanowisku",
          "Praktyczna znajomość pakietu MS Office",
          "Dokładność, rzetelność, samodzielność i terminowość",
        ],
      },
      {
        title: "To oferujemy",
        items: [
          "Pewną i stałą pracę w oparciu o umowę o pracę",
          "Atrakcyjne wynagrodzenie",
          "Pracę stacjonarną",
          "Możliwość elastycznego czasu pracy lub pracy w niepełnym wymiarze",
        ],
      },
      {
        title: "Dodatkowo otrzymasz",
        items: [
          "Zniżki na firmowe produkty",
          "Ubezpieczenie na życie",
          "Karty sportowe",
          "Preferencyjne pożyczki",
          "Dofinansowanie szkoleń i kursów",
        ],
      },
    ],
  },
  {
    slug: "glowna-ksiegowa",
    hero: {
      src: "/kariera/oferta-ksiegowosc.jpg",
      alt: "Księgowy przy biurku z dokumentami i kalkulatorem",
      position: "object-[70%_center] lg:object-[center_25%]",
    },
    title: "Główna/y księgowa/y",
    location: "Biała Podlaska",
    description:
      "Poszukujemy doświadczonego eksperta do prowadzenia pełnej księgowości oraz nadzoru nad prawidłowością finansowo-podatkową. Oferujemy stabilne zatrudnienie (UoP lub B2B), możliwość pracy hybrydowej oraz elastyczne godziny pracy.",
    applicationEmail: "rekrutacja@conkret.pl",
    isActive: true,
    sections: [
      {
        title: "Twój zakres obowiązków",
        items: [
          "Nadzór nad prowadzeniem kadr",
          "Wsparcie merytoryczne dla samodzielnego księgowego",
          "Sporządzanie sprawozdań finansowych",
          "Przekazywanie do US deklaracji podatkowych CIT, VAT",
          "Przygotowywanie dokumentacji do audytów i ewentualnych kontroli skarbowych",
        ],
      },
      {
        title: "Nasze wymagania",
        items: [
          "Wykształcenie kierunkowe",
          "Min. 3-letnie doświadczenie na podobnym stanowisku",
          "Dokładność, rzetelność, samodzielność, terminowość",
          "Praktyczna znajomość pakietu MS Office oraz Płatnik",
          "Umiejętność pracy w warunkach presji",
          "Skuteczność w działaniu i odpowiedzialność biznesowa",
          "Nastawienie na ciągły rozwój",
        ],
      },
      {
        title: "To oferujemy",
        items: [
          "Pewną i stałą pracę w oparciu o umowę o pracę lub umowę B2B",
          "Atrakcyjne wynagrodzenie",
          "Pracę stacjonarną lub hybrydową",
          "Możliwość elastycznego czasu pracy lub pracy w niepełnym wymiarze",
        ],
      },
      {
        title: "Mile widziane",
        items: ["Znajomość programu Raks SQL (wg potrzeb oferujemy również szkolenie w tym zakresie)"],
      },
      {
        title: "Dodatkowo otrzymasz",
        items: [
          "Zniżki na firmowe produkty",
          "Ubezpieczenie na życie",
          "Karty sportowe",
          "Preferencyjne pożyczki",
          "Mentoring pracowniczy wspierający Twój rozwój zawodowy",
        ],
      },
    ],
  },
];

export async function getJobs(): Promise<JobOffer[]> {
  return jobs.filter((j) => j.isActive);
}

export async function getJobBySlug(slug: string): Promise<JobOffer | null> {
  return jobs.find((j) => j.slug === slug && j.isActive) ?? null;
}

/** mailto link with the position in the subject, so applications arrive labelled. */
export function applyHref(job: Pick<JobOffer, "applicationEmail" | "title">) {
  return `mailto:${job.applicationEmail}?subject=${encodeURIComponent(`Aplikacja: ${job.title}`)}`;
}
