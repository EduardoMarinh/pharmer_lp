"use client";

import { FormEvent, useState } from "react";
import { site } from "@/content/site";
import {
  buildContactMessage,
  buildWhatsAppUrl,
  type ContactFields,
} from "@/lib/whatsapp";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export function Contact() {
  const [fields, setFields] = useState<ContactFields>({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});

  function validate(): Errors {
    const next: Errors = {};
    if (!fields.name.trim()) next.name = "Informe seu nome";
    if (!fields.email.trim()) next.email = "Informe seu e-mail";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()))
      next.email = "E-mail inválido";
    if (!fields.message.trim()) next.message = "Escreva sua mensagem";
    return next;
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) return;
    const url = buildWhatsAppUrl(
      site.whatsappE164,
      buildContactMessage(fields)
    );
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const inputClass =
    "mt-1 w-full rounded-lg border border-white/15 bg-white/10 px-3 py-3 text-white placeholder:text-white/50 outline-none focus:border-white/40";

  return (
    <section
      id={site.contact.id}
      className="px-4 py-20 md:px-6 md:py-28"
      style={{
        background:
          "linear-gradient(160deg, var(--brand-deep) 0%, var(--brand) 50%, color-mix(in srgb, var(--brand-bright) 70%, var(--brand-deep)) 100%)",
      }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="js-reveal mx-auto max-w-2xl text-center text-white">
          <h2 className="font-display text-[clamp(1.75rem,4vw,2.75rem)] font-bold">
            {site.contact.title}
          </h2>
          <p className="mt-4 text-white/85">{site.contact.intro}</p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <div className="js-reveal space-y-8 text-white">
            <div>
              <h3 className="font-display text-xl font-bold">Fale Conosco</h3>
              <dl className="mt-6 space-y-5">
                <div>
                  <dt className="text-sm text-white/70">Telefone</dt>
                  <dd>
                    <a
                      href={`tel:+${site.whatsappE164}`}
                      className="text-lg font-medium underline-offset-4 hover:underline"
                    >
                      {site.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-white/70">E-mail</dt>
                  <dd>
                    <a
                      href={`mailto:${site.email}`}
                      className="text-lg font-medium underline-offset-4 hover:underline"
                    >
                      {site.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-white/70">Atendimento</dt>
                  <dd className="text-lg font-medium">Nacional - Todo o Brasil</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-xl border border-white/15 bg-black/15 p-5 backdrop-blur-sm">
              <h4 className="font-display font-semibold">{site.contact.hours.title}</h4>
              <ul className="mt-3 space-y-2 text-sm text-white/90">
                <li>{site.contact.hours.weekdays}</li>
                <li>{site.contact.hours.saturday}</li>
                <li>{site.contact.hours.emergency}</li>
              </ul>
            </div>
          </div>

          <form
            className="js-reveal rounded-xl border border-white/15 bg-black/15 p-6 backdrop-blur-sm md:p-8"
            onSubmit={onSubmit}
            noValidate
          >
            <h3 className="font-display text-xl font-bold text-white">Envie sua Mensagem</h3>
            <div className="mt-6 grid gap-4">
              <label className="block text-sm text-white/80">
                Seu Nome*
                <input
                  className={inputClass}
                  value={fields.name}
                  onChange={(e) => setFields((f) => ({ ...f, name: e.target.value }))}
                  autoComplete="name"
                  required
                />
                {errors.name && <span className="mt-1 block text-xs text-red-200">{errors.name}</span>}
              </label>
              <label className="block text-sm text-white/80">
                Seu E-mail*
                <input
                  type="email"
                  className={inputClass}
                  value={fields.email}
                  onChange={(e) => setFields((f) => ({ ...f, email: e.target.value }))}
                  autoComplete="email"
                  required
                />
                {errors.email && (
                  <span className="mt-1 block text-xs text-red-200">{errors.email}</span>
                )}
              </label>
              <label className="block text-sm text-white/80">
                Telefone
                <input
                  className={inputClass}
                  value={fields.phone}
                  onChange={(e) => setFields((f) => ({ ...f, phone: e.target.value }))}
                  autoComplete="tel"
                />
              </label>
              <label className="block text-sm text-white/80">
                Empresa/Clínica
                <input
                  className={inputClass}
                  value={fields.company}
                  onChange={(e) => setFields((f) => ({ ...f, company: e.target.value }))}
                  autoComplete="organization"
                />
              </label>
              <label className="block text-sm text-white/80">
                Sua mensagem*
                <textarea
                  className={`${inputClass} min-h-28 resize-y`}
                  value={fields.message}
                  onChange={(e) => setFields((f) => ({ ...f, message: e.target.value }))}
                  required
                />
                {errors.message && (
                  <span className="mt-1 block text-xs text-red-200">{errors.message}</span>
                )}
              </label>
              <button
                type="submit"
                className="mt-2 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg font-semibold text-white"
                style={{ background: "var(--whatsapp)" }}
              >
                Enviar Mensagem
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
