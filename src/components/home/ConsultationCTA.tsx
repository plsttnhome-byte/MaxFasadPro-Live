"use client";

import { useRef, type FormEvent } from "react";
import { useInView } from "motion/react";
import {
  ChatCircleDots,
  InstagramLogo,
  PaperPlaneTilt,
  TelegramLogo,
  TiktokLogo,
} from "@phosphor-icons/react";
import { SITE } from "@/lib/constants";
import { useLeadForm } from "@/hooks/useLeadForm";
import { useResponsiveViewportMargin } from "@/hooks/useResponsiveViewportMargin";

export default function ConsultationCTA() {
  const { submitted, phoneTouched, submitting, error, submit, clearPhoneTouched } = useLeadForm();
  const viewportMargin = useResponsiveViewportMargin(120, 60);

  const sectionRef = useRef<HTMLElement>(null);
  const sectionInView = useInView(sectionRef, { once: true, amount: 0, margin: viewportMargin });

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value.trim();
    const phone = (form.elements.namedItem("phone") as HTMLInputElement).value.trim();
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value.trim();
    submit({ name, phone, message });
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`scroll-mt-[65px] bg-orange px-4 py-8 text-ink transition-[opacity,translate] duration-300 ease-out sm:scroll-mt-24 sm:px-6 sm:py-16 sm:duration-700 lg:px-12 lg:py-20 ${
        sectionInView ? "opacity-100 translate-y-0" : "opacity-0 sm:translate-y-16"
      }`}
    >
      <div className="mx-auto max-w-[1440px]" suppressHydrationWarning>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-12" suppressHydrationWarning>
          <div className="flex h-full flex-col" suppressHydrationWarning>
            <div suppressHydrationWarning>
              <h2 className="mb-6 text-[28px] font-extrabold uppercase leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl">
                Готові утеплити ваш фасад?
              </h2>
              <p className="mb-8 max-w-lg text-sm leading-[1.5] sm:text-base sm:leading-[1.6]">
                Дзвоніть, пишіть у Viber або залиште заявку — ми відповідаємо
                протягом дня.
              </p>
            </div>

            <div className="flex flex-1 flex-col justify-between rounded-lg border border-paper/10 bg-ink p-5 text-paper shadow-lg sm:p-8" suppressHydrationWarning>
              <a
                href={SITE.phoneHref}
                className="group flex transform-gpu cursor-pointer flex-col items-center rounded-2xl border border-paper/15 bg-ink-elevated p-6 text-center shadow-lg transition-[transform,border-color,box-shadow] duration-300 ease-out hover:scale-[1.01] hover:border-orange hover:shadow-[0_8px_28px_rgba(255,122,51,0.18)] lg:items-start lg:rounded-sm lg:px-6 lg:py-5 lg:text-left"
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-paper-muted">
                  Зателефонувати
                </span>
                <span className="mt-2 whitespace-nowrap text-2xl font-black tracking-tight text-paper transition-colors duration-300 ease-out group-hover:text-orange sm:text-3xl lg:text-4xl">
                  {SITE.phoneDisplay}
                </span>
              </a>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3" suppressHydrationWarning>
                <a
                  href={SITE.viberHref}
                  className="flex transform-gpu items-center justify-center gap-2 rounded-sm border border-paper/15 bg-ink-elevated px-4 py-4 text-paper transition-[transform,border-color,box-shadow] duration-300 ease-out hover:scale-[1.02] hover:border-orange hover:shadow-[0_8px_28px_rgba(255,122,51,0.18)]"
                >
                  <ChatCircleDots size={20} weight="bold" />
                  <span className="text-xs font-extrabold uppercase tracking-wide sm:text-sm">Viber</span>
                </a>

                <a
                  href={SITE.telegramHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex transform-gpu items-center justify-center gap-2 rounded-sm border border-paper/15 bg-ink-elevated px-4 py-4 text-paper transition-[transform,border-color,box-shadow] duration-300 ease-out hover:scale-[1.02] hover:border-orange hover:shadow-[0_8px_28px_rgba(255,122,51,0.18)]"
                >
                  <TelegramLogo size={20} weight="bold" />
                  <span className="text-xs font-extrabold uppercase tracking-wide sm:text-sm">Telegram</span>
                </a>

                <a
                  href={SITE.instagramHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex transform-gpu items-center justify-center gap-2 rounded-sm border border-paper/15 bg-ink-elevated px-4 py-4 text-paper transition-[transform,border-color,box-shadow] duration-300 ease-out hover:scale-[1.02] hover:border-orange hover:shadow-[0_8px_28px_rgba(255,122,51,0.18)]"
                >
                  <InstagramLogo size={20} weight="bold" />
                  <span className="text-xs font-extrabold uppercase tracking-wide sm:text-sm">
                    Instagram
                  </span>
                </a>

                <a
                  href={SITE.tiktokHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex transform-gpu items-center justify-center gap-2 rounded-sm border border-paper/15 bg-ink-elevated px-4 py-4 text-paper transition-[transform,border-color,box-shadow] duration-300 ease-out hover:scale-[1.02] hover:border-orange hover:shadow-[0_8px_28px_rgba(255,122,51,0.18)]"
                >
                  <TiktokLogo size={20} weight="bold" />
                  <span className="text-xs font-extrabold uppercase tracking-wide sm:text-sm">TikTok</span>
                </a>
              </div>
            </div>
          </div>

          <div className="flex h-full flex-col rounded-lg border border-paper/10 bg-ink p-5 text-paper shadow-lg sm:p-8" suppressHydrationWarning>
            <span className="mb-5 text-xs font-semibold uppercase tracking-wide text-paper-muted">
              Залиши заявку
            </span>

            {submitted ? (
              <p className="flex flex-1 items-center justify-center rounded-sm border-2 border-paper/20 bg-ink-elevated px-5 py-6 text-center font-bold uppercase text-paper">
                Прийнято. Ми зателефонуємо найближчим часом.
              </p>
            ) : (
              <form
                noValidate
                className="flex flex-1 flex-col gap-4"
                onSubmit={handleSubmit}
              >
                <input
                  type="text"
                  name="name"
                  placeholder="Ваше ім'я (необов'язково)"
                  className="rounded-sm border border-paper/15 bg-ink-elevated px-4 py-3.5 text-base font-medium text-paper placeholder:text-paper-muted transition-shadow duration-300 ease-out focus:border-orange focus:shadow-[0_0_0_3px_rgba(255,122,51,0.25)] focus:outline-none sm:py-3 sm:text-sm"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Ваш номер телефону *"
                  onChange={clearPhoneTouched}
                  className={`rounded-sm border bg-ink-elevated px-4 py-3.5 text-base font-medium text-paper placeholder:text-paper-muted transition-shadow duration-300 ease-out focus:border-orange focus:shadow-[0_0_0_3px_rgba(255,122,51,0.25)] focus:outline-none sm:py-3 sm:text-sm ${
                    phoneTouched ? "border-red-400" : "border-paper/15"
                  }`}
                />
                <textarea
                  name="message"
                  placeholder="Повідомлення (необов'язково)"
                  rows={4}
                  className="flex-1 resize-y rounded-sm border border-paper/15 bg-ink-elevated px-4 py-3.5 text-base font-medium text-paper placeholder:text-paper-muted transition-shadow duration-300 ease-out focus:border-orange focus:shadow-[0_0_0_3px_rgba(255,122,51,0.25)] focus:outline-none sm:py-3 sm:text-sm"
                />
                {error && (
                  <p className="text-xs font-semibold text-red-400">
                    Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте нам.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-1 flex h-11 w-full items-center justify-center gap-2 self-start rounded-sm border border-orange bg-orange px-6 text-sm font-extrabold uppercase tracking-wide text-ink transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60 sm:h-auto sm:w-fit sm:bg-ink-elevated sm:py-3 sm:text-orange sm:hover:bg-orange sm:hover:text-ink"
                >
                  <PaperPlaneTilt size={18} weight="bold" />
                  {submitting ? "Надсилаємо..." : "Надіслати заявку"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
