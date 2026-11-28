"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";

const fuelLinks = [
  { label: "Oferta", href: "/paliwa/oferta" },
  { label: "Proces logistyczny", href: "/paliwa/proces-logistyczny" },
  { label: "FAQ", href: "/paliwa/faq" },
];

const links = [
  { label: "O firmie", href: "/o-firmie" },
  { label: "Kariera", href: "/kariera" },
  { label: "Kontakt", href: "/kontakt" },
];

// Current page in the accent colour, with a 2px accent line on the header's bottom edge (desktop).
const activeDesktop =
  "text-[var(--ns-primary)] relative after:absolute after:inset-x-0 after:-bottom-[28px] after:h-[2px] after:bg-[var(--ns-primary)]";

export default function Header() {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const fuelActive = isActive("/paliwa");
  const [fuelOpen, setFuelOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[var(--ns-bg)] border-b border-[var(--ns-outline)]">
      <div className="ns-container flex items-center justify-between h-16 lg:h-20">
        <Link href="/" aria-label="CONKRET – strona główna" className="flex-shrink-0">
          <Image src="/logo.svg" alt="CONKRET" width={288} height={52} priority className="h-8 lg:h-10 w-auto" />
        </Link>

        {/* Menu two weight steps above body text: 600 */}
        <nav className="hidden lg:flex items-center gap-10 text-[17px] font-semibold" aria-label="Główna nawigacja">
          <Link
            href={links[0].href}
            aria-current={isActive(links[0].href) ? "page" : undefined}
            className={`hover:text-[var(--ns-primary)] transition-colors ${isActive(links[0].href) ? activeDesktop : ""}`}
          >
            {links[0].label}
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setFuelOpen(true)}
            onMouseLeave={() => setFuelOpen(false)}
          >
            <button
              type="button"
              aria-expanded={fuelOpen}
              onClick={() => setFuelOpen((o) => !o)}
              className={`flex items-center gap-1 hover:text-[var(--ns-primary)] transition-colors cursor-pointer ${fuelActive ? activeDesktop : ""}`}
            >
              Paliwa
              <ChevronDown size={18} className={fuelOpen ? "rotate-180" : ""} />
            </button>
            {fuelOpen && (
              // pt-[29px] bridges the gap to the header's bottom edge so hover holds
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-[29px] w-60">
                <div className="bg-[var(--ns-bg)] border border-[var(--ns-outline)]">
                  {fuelLinks.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      aria-current={isActive(l.href) ? "page" : undefined}
                      className={`block px-5 py-3 hover:bg-[var(--ns-surface)] hover:text-[var(--ns-primary)] transition-colors ${isActive(l.href) ? "text-[var(--ns-primary)]" : ""}`}
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {links.slice(1).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`hover:text-[var(--ns-primary)] transition-colors ${isActive(l.href) ? activeDesktop : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Link href="/kontakt" className="ns-btn ns-btn-primary hidden lg:inline-flex">
          Zapytaj o ofertę
        </Link>

        <button
          type="button"
          className="lg:hidden -mr-2 p-2"
          aria-label={menuOpen ? "Zamknij menu" : "Otwórz menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden border-t border-[var(--ns-outline)] bg-[var(--ns-bg)]">
          <nav className="ns-container py-4 flex flex-col font-semibold" aria-label="Menu mobilne">
            <Link
              href={links[0].href}
              aria-current={isActive(links[0].href) ? "page" : undefined}
              className={`py-3 border-b border-[var(--ns-outline)] ${isActive(links[0].href) ? "text-[var(--ns-primary)]" : ""}`}
            >
              {links[0].label}
            </Link>
            <p className="pt-3 pb-1 ns-label-sm text-[var(--ns-muted)]">Paliwa</p>
            {fuelLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`py-3 pl-4 border-b border-[var(--ns-outline)] ${isActive(l.href) ? "text-[var(--ns-primary)]" : ""}`}
              >
                {l.label}
              </Link>
            ))}
            {links.slice(1).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`py-3 border-b border-[var(--ns-outline)] ${isActive(l.href) ? "text-[var(--ns-primary)]" : ""}`}
              >
                {l.label}
              </Link>
            ))}
            <Link href="/kontakt" className="ns-btn ns-btn-primary mt-6 w-full">
              Zapytaj o ofertę
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
