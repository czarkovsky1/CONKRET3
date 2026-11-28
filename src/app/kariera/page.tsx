import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ApplyCta from "@/components/ApplyCta";
import { getJobs } from "@/lib/jobs";

export const metadata: Metadata = {
  title: "Kariera – CONKRET",
  description:
    "Dołącz do zespołu CONKRET. Sprawdź aktualne oferty pracy w firmie z ponad 35-letnim doświadczeniem w branży paliwowej.",
};

export default async function Kariera() {
  const jobs = await getJobs();

  return (
    <>
      <Header />
      <main>
        {/* 1. Hero */}
        <PageHero
          src="/kariera/drogowskaz.jpg"
          alt="Drogowskaz na tle wieczornego nieba"
          title="Kariera"
          text="Dołącz do naszego zespołu."
          imageClassName="object-[70%_center] lg:object-[center_65%]"
        />

        {/* 2. Open positions */}
        <section className="ns-section">
          <div className="ns-container">
            <h2 className="ns-h2">Sprawdź nasze oferty pracy</h2>
            <p className="mt-6 text-[var(--ns-muted)]">
              Poznaj aktualne oferty i znajdź miejsce dla siebie w naszym zespole.
            </p>

            {jobs.length === 0 ? (
              <p className="mt-10">Aktualnie nie prowadzimy rekrutacji. Zapraszamy do śledzenia tej strony.</p>
            ) : (
              <ul className="mt-10 grid gap-6 lg:grid-cols-2">
                {jobs.map((job) => (
                  <li key={job.slug}>
                    {/* The whole card is the link; the accent outline marks hover and focus */}
                    <Link
                      href={`/kariera/${job.slug}`}
                      className="group ns-card h-full flex flex-col p-6 lg:p-10 transition-colors hover:border-[var(--ns-primary)] focus-visible:border-[var(--ns-primary)]"
                    >
                      <h3 className="ns-h3 group-hover:text-[var(--ns-primary)] transition-colors">{job.title}</h3>
                      <p className="mt-3 flex items-center gap-2 text-[var(--ns-muted)]">
                        <MapPin size={20} strokeWidth={1.5} className="shrink-0 text-[var(--ns-primary)]" aria-hidden="true" />
                        {job.location}
                      </p>
                      <p className="mt-6 text-[var(--ns-muted)]">{job.description}</p>
                      <span className="ns-link mt-auto pt-10">
                        Zobacz ofertę
                        <ArrowRight size={20} strokeWidth={2} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* 3. How to apply */}
        <ApplyCta />
      </main>
      <Footer />
    </>
  );
}
