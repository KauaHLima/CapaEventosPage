"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  MessageCircle,
  Send,
  User,
} from "lucide-react";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];
const WHATSAPP_NUMBER = "5543991133838";
const WHATSAPP_DISPLAY = "(43) 99113-3838";

type ContactProfile = "Sou Atleta" | "Quero Patrocinar/Realizar Evento";

interface FormErrors {
  name?: string;
  contact?: string;
}

function isValidContact(value: string): boolean {
  const trimmed = value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const digits = trimmed.replace(/\D/g, "");
  return emailPattern.test(trimmed) || digits.length >= 10;
}

export function FinalCtaSection() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [profile, setProfile] = useState<ContactProfile>("Sou Atleta");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FormErrors = {};
    const cleanName = name.trim();
    const cleanContact = contact.trim();

    if (cleanName.length < 2) {
      nextErrors.name = "Informe seu nome completo (mínimo 2 caracteres).";
    }

    if (!isValidContact(cleanContact)) {
      nextErrors.contact =
        "Informe um WhatsApp com DDD ou um e-mail válido para retorno.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  const resetForm = () => {
    setName("");
    setContact("");
    setProfile("Sou Atleta");
    setErrors({});
    setSubmitted(false);
  };

  const whatsappDirectUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Olá, equipe Capa Eventos! Gostaria de mais informações sobre as provas e projetos em Londrina."
  )}`;

  const whatsappFollowupUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Olá, equipe Capa Eventos! Meu nome é ${name.trim()} (${profile}). Meu contato: ${contact.trim()}.`
  )}`;

  return (
    <section
      id="contato"
      aria-labelledby="cta-final-heading"
      className="relative scroll-mt-20 border-t border-[#E2E8F0] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{
            duration: prefersReducedMotion ? 0.01 : 0.38,
            ease: EASE_OUT_EXPO,
          }}
          className="relative overflow-hidden rounded-none border border-[#E2E8F0] border-t-[3px] border-t-[#0066B3] bg-white p-6 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left Column: Headline + Direct WhatsApp Path */}
            <div className="space-y-6 lg:col-span-6">
              <p className="inline-block border border-slate-300 border-l-[3px] border-l-[#D71920] bg-white px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0F172A]">
                Atendimento Direto • Londrina - PR
              </p>

              <h2
                id="cta-final-heading"
                className="font-display-heading text-[clamp(2rem,4vw,3.35rem)] leading-[1.04] text-[#0F172A]"
              >
                PRONTO PARA SUA PRÓXIMA LARGADA — OU PARA CRIAR O PRÓXIMO GRANDE
                EVENTO DE LONDRINA?
              </h2>

              <p className="max-w-[54ch] text-sm leading-relaxed text-[#475569] sm:text-base">
                Fale direto com a equipe da Capa Eventos para dúvidas sobre
                inscrições, assessorias esportivas, patrocínios ou produção de
                provas corporativas.
              </p>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-none bg-[#D71920] px-6 text-sm font-bold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-[#B8141A] active:bg-[#9E1116]"
                >
                  <MessageCircle
                    className="h-5 w-5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Falar com a Equipe Capa</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                </a>

                <div className="flex flex-col border-l border-[#CBD5E1] pl-3">
                  <span className="font-mono text-xs font-bold text-[#0F172A]">
                    {WHATSAPP_DISPLAY}
                  </span>
                  <span className="text-xs text-[#64748B]">
                    WhatsApp Comercial &amp; Atletas
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Quick Inline Form */}
            <div className="rounded-none border border-[#E2E8F0] bg-white p-5 sm:p-6 lg:col-span-6">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex flex-col items-start gap-4 py-4"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center border border-emerald-700/30 bg-emerald-50 text-emerald-700">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#0F172A]">
                      Solicitação Recebida
                    </h3>
                    <p className="text-sm leading-relaxed text-[#475569]">
                      Obrigado,{" "}
                      <strong className="font-semibold text-[#0F172A]">
                        {name.trim()}
                      </strong>
                      . Nossa equipe recebeu seu interesse em{" "}
                      <span className="font-mono text-xs font-semibold text-[#0066B3]">
                        {profile}
                      </span>{" "}
                      e retornará pelo contato informado ({contact.trim()}).
                    </p>
                  </div>

                  <div className="flex w-full flex-col gap-2.5 pt-2 sm:flex-row">
                    <a
                      href={whatsappFollowupUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#0066B3] px-4 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#005291]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Agilizar no WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-slate-300 bg-[#F8F9FA] px-4 text-xs font-bold uppercase tracking-wide text-[#0F172A] transition-colors hover:border-[#0F172A]"
                    >
                      Novo envio
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-4"
                  aria-label="Formulário de contato rápido Capa Eventos"
                >
                  <div className="border-b border-slate-200 pb-3">
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0F172A]">
                      Contato Rápido
                    </p>
                  </div>

                  {/* Profile Selector */}
                  <fieldset className="space-y-2">
                    <legend className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                      Como podemos ajudar?
                    </legend>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {(
                        [
                          {
                            value: "Sou Atleta",
                            icon: User,
                          },
                          {
                            value: "Quero Patrocinar/Realizar Evento",
                            icon: Building2,
                          },
                        ] as const
                      ).map(({ value, icon: Icon }) => {
                        const selected = profile === value;
                        return (
                          <button
                            key={value}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setProfile(value)}
                            className={`flex min-h-[46px] items-center gap-2.5 rounded-none border px-3.5 py-2 text-left text-xs font-semibold transition-colors duration-150 sm:text-[13px] ${
                              selected
                                ? "border-[#0066B3] bg-[#0066B3]/8 text-[#0F172A]"
                                : "border-[#CBD5E1] bg-[#F8F9FA] text-[#475569] hover:border-[#0F172A] hover:text-[#0F172A]"
                            }`}
                          >
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                selected ? "text-[#0066B3]" : "text-[#64748B]"
                              }`}
                              aria-hidden="true"
                            />
                            <span className="leading-tight">{value}</span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Name Input (16px min font-size for iOS anti-zoom) */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="cta-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#475569]"
                    >
                      Nome
                    </label>
                    <input
                      id="cta-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name)
                          setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Seu nome ou empresa"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "cta-name-error" : undefined}
                      className="min-h-[48px] w-full rounded-none border border-[#CBD5E1] bg-[#F8F9FA] px-3.5 text-base text-[#0F172A] placeholder:text-[#64748B] transition-colors focus:border-[#0066B3] focus:bg-white"
                    />
                    {errors.name && (
                      <p
                        id="cta-name-error"
                        role="alert"
                        className="text-xs font-semibold text-[#D71920]"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* WhatsApp / Email Input (16px min font-size for iOS anti-zoom) */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="cta-contact"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#475569]"
                    >
                      WhatsApp ou E-mail
                    </label>
                    <input
                      id="cta-contact"
                      name="contact"
                      type="text"
                      inputMode="email"
                      autoComplete="email"
                      required
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        if (errors.contact)
                          setErrors((prev) => ({
                            ...prev,
                            contact: undefined,
                          }));
                      }}
                      placeholder="(43) 99999-9999 ou voce@empresa.com.br"
                      aria-invalid={Boolean(errors.contact)}
                      aria-describedby={
                        errors.contact ? "cta-contact-error" : undefined
                      }
                      className="min-h-[48px] w-full rounded-none border border-[#CBD5E1] bg-[#F8F9FA] px-3.5 text-base text-[#0F172A] placeholder:text-[#64748B] transition-colors focus:border-[#0066B3] focus:bg-white"
                    />
                    {errors.contact && (
                      <p
                        id="cta-contact-error"
                        role="alert"
                        className="text-xs font-semibold text-[#D71920]"
                      >
                        {errors.contact}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-none bg-[#0066B3] px-5 text-xs font-bold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-[#005291] active:bg-[#004275]"
                  >
                    <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Enviar Mensagem</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
