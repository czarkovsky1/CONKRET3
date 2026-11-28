import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Mail, MapPin } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { applyHref, getJobBySlug, getJobs } from "@/lib/jobs";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const jobs = await getJobs();
  return jobs.map((job) => ({ slug: job.slug }));
}

// Only the offers listed above exist; any other address is a 404.
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const job = await getJobBySlug((await params).slug);
  if (!job) return {};
  return {
    title: `${job.title} – Kariera – CONKRET`,
    description: job.description,
  };
}

export default async function JobOffer({ params }: Props) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job) notFound();

  const otherJobs = (await getJobs()).filter((j) => j.slug !== job.slug);
  const apply = applyHref(job);

  return (
    <>
      <Header />
      <main>
        {/* 1. Hero — same size and photo treatment as the other subpages */}
        <PageHero
          src={job.hero.src}
          alt={job.hero.alt}
          title={job.title}
          text={
            <span className="flex items-center gap-2 font-semibold">
              <MapPin size={24} strokeWidth={1.5} className="shrink-0" aria-hidden="true" />
              Miejsce pracy: {job.location}
            </span>
          }
          imageClassName={job.hero.position}
        />

        {/* 2. Offer details beside a sticky "how to apply" card */}
        <section className="ns-section">
          <div className="ns-container grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-20 items-start">
            <div className="flex flex-col gap-10 lg:gap-16">
              <div>
                <Link href="/kariera" className="ns-link">
                  <ArrowLeft size={20} strokeWidth={2} aria-hidden="true" />
                  Wszystkie oferty pracy
                </Link>
                <p className="mt-10 text-[var(--ns-muted)]">{job.description}</p>
                {/* On a phone the apply card sits below the whole offer, so offer a button up here too */}
                <a href={apply} className="ns-btn ns-btn-primary mt-10 lg:hidden">
                  Aplikuj
                </a>
              </div>

              {job.sections.map((section) => (
                <div key={section.title} className="border-t border-[var(--ns-card-border)] pt-6">
                  <h2 className="ns-h3">{section.title}</h2>
                  <ul className="mt-6 flex flex-col gap-4">
                    {section.items.map((item) => (
                      <li key={item} className="flex gap-4">
                        {/* Nudged down so the tick sits on the first line's x-height */}
                        <Check size={22} strokeWidth={2} className="shrink-0 mt-[3px] text-[var(--ns-primary)]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Header is 64/80px tall and sticky, so the card stops just below it */}
            <aside className="bg-[var(--ns-surface)] p-6 lg:p-10 lg:sticky lg:top-[120px]">
              <h2 className="ns-h3">Aplikuj już dziś!</h2>
              <p className="mt-6 text-[var(--ns-muted)]">Napisz do nas wiadomość e-mail:</p>
              <a
                href={apply}
                className="mt-2 inline-flex items-center gap-3 font-semibold break-all hover:text-[var(--ns-primary)] transition-colors"
              >
                <Mail size={24} strokeWidth={1.5} className="shrink-0 text-[var(--ns-primary)]" aria-hidden="true" />
                {job.applicationEmail}
              </a>
              <a href={apply} className="ns-btn ns-btn-primary mt-10 w-full">
                Aplikuj
              </a>
            </aside>
          </div>
        </section>

        {/* 3. Other offers, if there are any */}
        {otherJobs.length > 0 && (
          <section className="ns-section pt-0 lg:pt-0">
            <div className="ns-container">
              <div className="ns-divider">
                <h2 className="ns-h2">Inne oferty pracy</h2>
                <ul className="mt-10 border-t border-[var(--ns-card-border)]">
                  {otherJobs.map((j) => (
                    <li key={j.slug} className="border-b border-[var(--ns-card-border)]">
                      <Link
                        href={`/kariera/${j.slug}`}
                        className="group flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-6"
                      >
                        <span className="ns-h3 group-hover:text-[var(--ns-primary)] transition-colors">{j.title}</span>
                        <span className="flex items-center gap-6 text-[var(--ns-muted)]">
                          <span className="flex items-center gap-2">
                            <MapPin size={20} strokeWidth={1.5} className="text-[var(--ns-primary)]" aria-hidden="true" />
                            {j.location}
                          </span>
                          <ArrowRight
                            size={24}
                            strokeWidth={2}
                            className="text-[var(--ns-primary)] transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
