import { Mail } from "lucide-react";

/**
 * Closing block on the career pages: how to apply, with the recruitment e-mail as the action.
 * `href` lets an offer page pre-fill the subject with its position.
 */
export default function ApplyCta({
  email = "rekrutacja@conkret.pl",
  href,
}: {
  email?: string;
  href?: string;
}) {
  return (
    <section className="ns-section pt-0 lg:pt-0">
      <div className="ns-container">
        <div className="ns-divider flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10">
          <div className="max-w-[760px]">
            {/* Pull up by the half-leading so the cap line meets the top of the button */}
            <h2 className="ns-h2 lg:-mt-[0.11em]">Aplikuj już dziś!</h2>
            <p className="mt-6 text-[var(--ns-muted)]">
              Dołącz do zespołu Conkret i rozwijaj swoją karierę w firmie z ponad 35-letnim doświadczeniem.
              Napisz do nas wiadomość e-mail.
            </p>
          </div>
          <a href={href ?? `mailto:${email}`} className="ns-btn ns-btn-primary sm:self-start lg:self-auto">
            <Mail size={20} strokeWidth={1.75} aria-hidden="true" />
            {email}
          </a>
        </div>
      </div>
    </section>
  );
}
