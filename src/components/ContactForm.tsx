"use client";

import { type FormEvent, useState } from "react";

const EMAIL = "kontakt@conkret.pl";

/**
 * Contact form. No mail service is connected yet, so submitting hands the finished message to
 * the visitor's own e-mail program; nothing is sent or stored by the site itself.
 */
export default function ContactForm() {
  const [prepared, setPrepared] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    const phone = field("phone");
    const lines = [field("message"), "", field("name"), `E-mail: ${field("email")}`];
    if (phone) lines.push(`Telefon: ${phone}`);

    const subject = encodeURIComponent(`Wiadomość ze strony – ${field("name")}`);
    const body = encodeURIComponent(lines.join("\r\n"));
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setPrepared(true);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
      <label className="block">
        <span className="ns-field-label">Imię</span>
        <input className="ns-input" type="text" name="name" autoComplete="given-name" required />
      </label>
      <label className="block">
        <span className="ns-field-label">E-mail</span>
        <input className="ns-input" type="email" name="email" autoComplete="email" required />
      </label>
      <label className="block">
        <span className="ns-field-label">Numer telefonu (opcjonalnie)</span>
        <input className="ns-input" type="tel" name="phone" autoComplete="tel" />
      </label>
      <label className="block">
        <span className="ns-field-label">Wiadomość</span>
        {/* Capped so the whole message still fits in an e-mail link */}
        <textarea className="ns-input" name="message" rows={5} maxLength={1500} required />
      </label>
      <div className="mt-3">
        <button type="submit" className="ns-btn ns-btn-primary w-full sm:w-auto cursor-pointer">
          Wyślij wiadomość
        </button>
        <p className="mt-4 ns-label-sm text-[var(--ns-muted)]" role="status">
          {prepared ? (
            <>
              Wyślij przygotowaną wiadomość w swoim programie pocztowym. Jeśli nic się nie otworzyło,
              napisz na{" "}
              <a href={`mailto:${EMAIL}`} className="font-semibold underline underline-offset-4">
                {EMAIL}
              </a>
              .
            </>
          ) : (
            "Po kliknięciu otworzy się Twój program pocztowy z gotową wiadomością."
          )}
        </p>
      </div>
    </form>
  );
}
