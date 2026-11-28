import Image from "next/image";
import Link from "next/link";

const columns = [
  {
    title: "Paliwa",
    links: [
      { label: "Oferta", href: "/paliwa/oferta" },
      { label: "Proces logistyczny", href: "/paliwa/proces-logistyczny" },
      { label: "FAQ", href: "/paliwa/faq" },
    ],
  },
  {
    title: "Firma",
    links: [
      { label: "O firmie", href: "/o-firmie" },
      { label: "Kariera", href: "/kariera" },
      { label: "Kontakt", href: "/kontakt" },
    ],
  },
];

const contacts = [
  { label: "+48 605 255 644", href: "tel:+48605255644" },
  { label: "+48 83 342 34 03", href: "tel:+48833423403" },
  { label: "+48 605 844 130 (Dział Logistyki)", href: "tel:+48605844130" },
  { label: "sprzedaz@conkret.pl", href: "mailto:sprzedaz@conkret.pl" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--ns-surface)]">
      <div className="ns-container pt-10 lg:pt-20 pb-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1.2fr_1fr_1fr] lg:gap-6">
          <div className="max-w-[360px]">
            <Image src="/logo.svg" alt="CONKRET" width={288} height={52} className="h-10 w-auto mb-5" />
            <p className="ns-body-sm text-[var(--ns-muted)]">
              Od 1991 roku dostarczamy paliwa najwyższej jakości klientom indywidualnym, firmom i instytucjom.
            </p>
          </div>

          <div>
            <p className="ns-label-md mb-5">Kontakt</p>
            <ul className="flex flex-col gap-3 ns-body-sm">
              {contacts.map((c) => (
                <li key={c.href}>
                  <a href={c.href} className="hover:text-[var(--ns-primary)] transition-colors">
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="ns-label-md mb-5">{col.title}</p>
              <ul className="flex flex-col gap-3 ns-body-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:text-[var(--ns-primary)] transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 lg:mt-20 pt-6 border-t border-[var(--ns-outline)] flex flex-col sm:flex-row justify-between gap-3 ns-label-sm text-[var(--ns-muted)]">
          <p>© 1991–{year} CONKRET. Wszystkie prawa zastrzeżone.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[var(--ns-ink)]">Polityka prywatności</a>
            <a href="#" className="hover:text-[var(--ns-ink)]">Regulamin</a>
            <a href="#" className="hover:text-[var(--ns-ink)]">Facebook</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
