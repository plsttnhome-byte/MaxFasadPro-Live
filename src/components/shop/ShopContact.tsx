"use client";

import { type FormEvent } from "react";
import { MapPin, PaperPlaneTilt, Phone } from "@phosphor-icons/react";
import { useLeadForm } from "@/hooks/useLeadForm";
import { SITE } from "@/lib/constants";

export default function ShopContact() {
  const { submitted, phoneTouched, submitting, error, submit, clearPhoneTouched } = useLeadForm();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value.trim();
    const phone = (form.elements.namedItem("phone") as HTMLInputElement).value.trim();
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value.trim();
    submit({ name, phone, message: message || "Запит про наявність матеріалів" });
  }

  return (
    <section id="contact" className="bg-ink-elevated/40 pt-[88px] pb-16 sm:pb-20 lg:pb-24 lg:pt-[80px]">
      <div className="mx-auto grid max-w-5xl gap-10 px-4 md:px-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-2xl font-extrabold uppercase tracking-tight text-paper sm:text-3xl lg:text-4xl">
            Зв&apos;яжіться <span className="text-orange">з нами</span>
          </h2>

          <div className="mt-3 flex flex-col gap-3 text-base text-paper-muted">
            <p className="text-lg font-bold uppercase tracking-wide text-paper">
              ФОП Кучер Максим Петрович
            </p>
            <a
              href={SITE.phoneHref}
              className="inline-flex w-fit items-center gap-3 rounded bg-orange px-6 py-4 text-xl font-extrabold text-ink transition-transform duration-300 ease-out hover:scale-105"
            >
              <Phone size={22} weight="bold" />
              {SITE.phoneDisplay}
            </a>
            <p className="flex items-center gap-2.5">
              <MapPin size={20} weight="bold" className="text-orange" />
              {SITE.serviceArea}, м. Житомир
            </p>
          </div>
        </div>

        <div className="border border-paper/15 bg-ink-elevated p-6 sm:p-9">
          <p className="text-xl font-bold uppercase tracking-wide text-paper">
            Безкоштовна консультація
          </p>
          <p className="mt-1 text-sm text-paper-muted">
            Залиште контакт — уточнимо наявність і ціну під ваш об&apos;єм.
          </p>

          {submitted ? (
            <p className="mt-4 flex items-center justify-center rounded-sm border-2 border-paper/20 bg-ink px-5 py-6 text-center font-bold uppercase text-paper">
              Прийнято. Ми зателефонуємо найближчим часом.
            </p>
          ) : (
            <form noValidate className="mt-4 flex flex-col gap-3" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Ваше ім'я (необов'язково)"
                className="rounded-sm border border-paper/15 bg-ink px-4 py-4 text-base font-medium text-paper placeholder:text-paper-muted transition-shadow duration-300 ease-out focus:border-orange focus:shadow-[0_0_0_3px_rgba(255,122,51,0.25)] focus:outline-none"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Ваш номер телефону *"
                onChange={clearPhoneTouched}
                className={`rounded-sm border bg-ink px-4 py-4 text-base font-medium text-paper placeholder:text-paper-muted transition-shadow duration-300 ease-out focus:border-orange focus:shadow-[0_0_0_3px_rgba(255,122,51,0.25)] focus:outline-none ${
                  phoneTouched ? "border-red-400" : "border-paper/15"
                }`}
              />
              <textarea
                name="message"
                placeholder="Який матеріал і скільки потрібно? (необов'язково)"
                rows={3}
                className="resize-y rounded-sm border border-paper/15 bg-ink px-4 py-4 text-base font-medium text-paper placeholder:text-paper-muted transition-shadow duration-300 ease-out focus:border-orange focus:shadow-[0_0_0_3px_rgba(255,122,51,0.25)] focus:outline-none"
              />
              {error && (
                <p className="text-xs font-semibold text-red-400">
                  Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте нам.
                </p>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="mt-1 flex h-14 w-full items-center justify-center gap-2 rounded-sm border border-orange bg-orange px-6 text-base font-extrabold uppercase tracking-wide text-ink transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <PaperPlaneTilt size={20} weight="bold" />
                {submitting ? "Надсилаємо..." : "Надіслати"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
